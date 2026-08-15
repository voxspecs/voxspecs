import { useCallback, useEffect, useRef, useState } from "react";
import * as tf from "@tensorflow/tfjs";
import {
  FilesetResolver,
  HandLandmarker,
  type HandLandmarkerResult,
} from "@mediapipe/tasks-vision";

// ============================================================
// SETTINGS — mirrors the constants in isl_word_app.py
// ============================================================
const IMAGE_SIZE = 160;
const CONFIDENCE_THRESHOLD = 0.75;
const HOLD_TIME_MS = 1500;
const SMOOTHING_FRAMES = 8;
const PROBABILITY_MARGIN = 0.1;
const RELEASE_TIME_MS = 750;

const MODEL_URL = "/models/isl_words_model/model.json";
const CLASS_NAMES_URL = "/models/word_class_names.json";
const HAND_LANDMARKER_TASK_URL =
  "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";
const MEDIAPIPE_WASM_URL =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm";

export interface ISLRecognitionState {
  isLoading: boolean;
  isReady: boolean;
  error: string | null;
  isCameraOn: boolean;
  currentWord: string;
  confidence: number;
  holdProgress: number; // 0..1
  wordLocked: boolean;
  typedText: string;
}

export function useISLRecognition() {
  const videoRef = useRef<HTMLVideoElement>(null);
  // TEMP DEBUG: shows the exact 160x160 crop being fed to the model.
  // Remove this ref, the DemoSection <canvas>, and the draw call below
  // once you're done comparing crops against the desktop app.
  const debugCanvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const modelRef = useRef<tf.GraphModel | null>(null);
  const landmarkerRef = useRef<HandLandmarker | null>(null);
  const classNamesRef = useRef<string[]>([]);
  const rafRef = useRef<number | null>(null);

  const historyRef = useRef<number[][]>([]);
  const candidateWordRef = useRef<string | null>(null);
  const candidateStartRef = useRef<number | null>(null);
  const wordLockedRef = useRef(false);
  const releaseStartRef = useRef<number | null>(null);

  const [state, setState] = useState<ISLRecognitionState>({
    isLoading: true,
    isReady: false,
    error: null,
    isCameraOn: false,
    currentWord: "Unknown",
    confidence: 0,
    holdProgress: 0,
    wordLocked: false,
    typedText: "",
  });

  // --- Load model + labels + hand landmarker once ---
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [model, classNames] = await Promise.all([
          tf.loadGraphModel(MODEL_URL),
          fetch(CLASS_NAMES_URL).then((r) => r.json() as Promise<string[]>),
        ]);
        const vision = await FilesetResolver.forVisionTasks(MEDIAPIPE_WASM_URL);
        const landmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: HAND_LANDMARKER_TASK_URL,
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numHands: 2,
          minHandDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5,
        });

        if (cancelled) return;
        modelRef.current = model;
        classNamesRef.current = classNames;
        landmarkerRef.current = landmarker;
        setState((s) => ({ ...s, isLoading: false, isReady: true }));
      } catch (err) {
        if (cancelled) return;
        setState((s) => ({
          ...s,
          isLoading: false,
          error: err instanceof Error ? err.message : "Failed to load model",
        }));
      }
    })();

    return () => {
      cancelled = true;
      modelRef.current?.dispose();
      landmarkerRef.current?.close();
    };
  }, []);

  const speak = useCallback((text: string) => {
    if (!("speechSynthesis" in window)) return;
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1.0;
    window.speechSynthesis.speak(utter);
  }, []);

  const acceptWord = useCallback(
    (word: string) => {
      setState((s) => ({
        ...s,
        typedText: s.typedText ? `${s.typedText} ${word}` : word,
      }));
      speak(word);
    },
    [speak]
  );

  // --- Per-frame detection + prediction loop ---
  const runDetection = useCallback(() => {
    const video = videoRef.current;
    const model = modelRef.current;
    const landmarker = landmarkerRef.current;
    const classNames = classNamesRef.current;

    if (!video || !model || !landmarker || video.readyState < 2) {
      rafRef.current = requestAnimationFrame(runDetection);
      return;
    }

    const now = performance.now();
    const result: HandLandmarkerResult = landmarker.detectForVideo(video, now);

    if (!result.landmarks || result.landmarks.length === 0) {
      historyRef.current = [];
      candidateWordRef.current = null;
      candidateStartRef.current = null;
      wordLockedRef.current = false;
      setState((s) => ({
        ...s,
        currentWord: "Unknown",
        confidence: 0,
        holdProgress: 0,
        wordLocked: false,
      }));
      rafRef.current = requestAnimationFrame(runDetection);
      return;
    }

    // --- Bounding box across ALL detected hands (matches isl_word_app.py) ---
    const w = video.videoWidth;
    const h = video.videoHeight;
    let minX = Infinity,
      minY = Infinity,
      maxX = -Infinity,
      maxY = -Infinity;

    for (const hand of result.landmarks) {
      for (const pt of hand) {
        const x = pt.x * w;
        const y = pt.y * h;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }

    const handW = maxX - minX;
    const handH = maxY - minY;
    const padding = Math.max(handW, handH) * 0.02;
    minX -= padding;
    maxX += padding;
    minY -= padding;
    maxY += padding;
    minX = Math.max(0, minX);
    minY = Math.max(0, minY);
    maxX = Math.min(w, maxX);
    maxY = Math.min(h, maxY);

    // Square crop, centered, clamped to frame bounds
    const cropSize = Math.max(maxX - minX, maxY - minY);
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    let sx1 = cx - cropSize / 2;
    let sy1 = cy - cropSize / 2;
    let sx2 = cx + cropSize / 2;
    let sy2 = cy + cropSize / 2;
    if (sx1 < 0) {
      sx2 -= sx1;
      sx1 = 0;
    }
    if (sy1 < 0) {
      sy2 -= sy1;
      sy1 = 0;
    }
    if (sx2 > w) {
      sx1 -= sx2 - w;
      sx2 = w;
    }
    if (sy2 > h) {
      sy1 -= sy2 - h;
      sy2 = h;
    }
    sx1 = Math.max(0, sx1);
    sy1 = Math.max(0, sy1);

    if (sx2 - sx1 <= 0 || sy2 - sy1 <= 0) {
      rafRef.current = requestAnimationFrame(runDetection);
      return;
    }

    // --- Crop + resize to 160x160 + predict ---
    // NOTE: values are left as raw 0-255 pixels — the model has its own
    // (x/127.5 - 1.0) normalization baked into the graph. Do not
    // pre-normalize here or predictions will be wrong.
    const cropped = tf.tidy(() => {
      const frameTensor = tf.browser.fromPixels(video); // [H, W, 3], 0-255
      return tf.image.cropAndResize(
        frameTensor.expandDims(0).toFloat() as tf.Tensor4D,
        [[sy1 / h, sx1 / w, sy2 / h, sx2 / w]],
        [0],
        [IMAGE_SIZE, IMAGE_SIZE]
      );
    });

    // TEMP DEBUG: paint the exact crop the model sees. Compare this against
    // what isl_word_app.py was cropping locally for the same sign.
    if (debugCanvasRef.current) {
      tf.browser.toPixels(
        cropped.squeeze([0]) as tf.Tensor3D,
        debugCanvasRef.current
      );
    }

    const predArray = tf.tidy(() => {
      const out = model.predict(cropped) as tf.Tensor;
      return Array.from(out.dataSync());
    });
    cropped.dispose();

    // --- Smooth over last N frames (rolling average) ---
    historyRef.current.push(predArray);
    if (historyRef.current.length > SMOOTHING_FRAMES) historyRef.current.shift();

    const avg = new Array(predArray.length).fill(0);
    for (const p of historyRef.current) p.forEach((v, i) => (avg[i] += v));
    avg.forEach((_, i) => (avg[i] /= historyRef.current.length));

    const ranked = avg
      .map((v, i) => [v, i] as [number, number])
      .sort((a, b) => b[0] - a[0]);
    const [topProb, topIdx] = ranked[0];
    const secondProb = ranked[1]?.[0] ?? 0;
    const word = classNames[topIdx] ?? "Unknown";
    const valid =
      topProb >= CONFIDENCE_THRESHOLD && topProb - secondProb >= PROBABILITY_MARGIN;

    // --- Hold-time / release-time state machine (matches isl_word_app.py) ---
    let holdProgress = 0;
    let locked = wordLockedRef.current;

    if (valid) {
      releaseStartRef.current = null;

      if (candidateWordRef.current !== word) {
        candidateWordRef.current = word;
        candidateStartRef.current = now;
        wordLockedRef.current = false;
        locked = false;
      }

      const elapsed = now - (candidateStartRef.current ?? now);
      holdProgress = Math.min(1, elapsed / HOLD_TIME_MS);

      if (holdProgress >= 1 && !wordLockedRef.current) {
        wordLockedRef.current = true;
        locked = true;
        acceptWord(word);
      }
    } else if (wordLockedRef.current) {
      // Sign must be released before the next word can be accepted
      if (releaseStartRef.current === null) releaseStartRef.current = now;
      if (now - releaseStartRef.current >= RELEASE_TIME_MS) {
        wordLockedRef.current = false;
        candidateWordRef.current = null;
        candidateStartRef.current = null;
      }
      locked = wordLockedRef.current;
    } else {
      candidateWordRef.current = null;
      candidateStartRef.current = null;
    }

    setState((s) => ({
      ...s,
      currentWord: valid ? word : "Unknown",
      confidence: topProb,
      holdProgress,
      wordLocked: locked,
    }));

    rafRef.current = requestAnimationFrame(runDetection);
  }, [acceptWord]);

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720, facingMode: "user" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setState((s) => ({ ...s, isCameraOn: true, error: null }));
      rafRef.current = requestAnimationFrame(runDetection);
    } catch (err) {
      setState((s) => ({
        ...s,
        error: err instanceof Error ? err.message : "Camera access denied",
      }));
    }
  }, [runDetection]);

  const stopCamera = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setState((s) => ({
      ...s,
      isCameraOn: false,
      currentWord: "Unknown",
      confidence: 0,
      holdProgress: 0,
    }));
  }, []);

  const clearText = useCallback(() => {
    setState((s) => ({ ...s, typedText: "" }));
  }, []);

  const backspace = useCallback(() => {
    setState((s) => ({ ...s, typedText: s.typedText.slice(0, -1) }));
  }, []);

  useEffect(() => {
    return () => stopCamera();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    videoRef,
    debugCanvasRef, // TEMP DEBUG — remove along with the rest of the debug wiring
    state,
    startCamera,
    stopCamera,
    clearText,
    backspace,
  };
}
