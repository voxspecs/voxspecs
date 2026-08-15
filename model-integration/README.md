# VoxSpecs — Model Integration Plan

## What's in the model

`isl_words_model.keras` is a **Keras 3 native-format** model (TensorFlow), not
`.h5` or PyTorch. Its architecture:

```
Input (160×160×3)
  -> data augmentation block (RandomRotation/Zoom/Translation/Contrast)
     — only active during training, no-op at inference
  -> x / 127.5 - 1.0        (MobileNetV2-style normalization, BAKED INTO the graph)
  -> MobileNetV2 (alpha=1.0, 160×160 input) backbone
  -> GlobalAveragePooling2D
  -> Dense(256, relu) -> Dropout(0.4)
  -> Dense(128, relu) -> Dropout(0.25)
  -> Dense(10, softmax)     -> word_class_names.json order:
     [BYE, GOOD, HELLO, HELP, I LOVE YOU, NO, PLEASE, THANKS, WELCOME, YES]
```

Important: the model expects **raw 0–255 pixel values**, not pre-scaled
0–1 floats — normalization happens inside the graph itself. Don't divide
by 255 before feeding it in the browser, or predictions will be wrong.

From `isl_word_app.py`, the preprocessing pipeline before the model ever
sees a frame is:
1. MediaPipe Hands detects up to 2 hands, giving 21 landmarks each
2. A bounding box is built across ALL detected hand landmarks
3. 2% padding is added, then it's forced into a **square** crop (centered,
   clamped to frame edges)
4. That square region is resized to 160×160 and fed to the model
5. Predictions are smoothed over the last 8 frames (rolling average)
6. A word is only "accepted" if: confidence ≥ 75%, it beats the runner-up
   by ≥10 points, and it's held steady for 1.5s continuously
7. After acceptance, the sign must be released for 0.75s before the next
   word can be accepted
8. Every accepted word is spoken aloud (originally via `pyttsx3`)

The included `useISLRecognition.ts` reproduces this exact state machine in
the browser, and `DemoSection.tsx` wires it into your blank Demo section.

## Step 1 — Convert the model (run locally, NOT in the browser)

You need Python with `tensorflow` + `tensorflowjs` installed (the same
environment `isl_word_app.py` already runs in, plus one extra package):

```bash
pip install tensorflowjs
python convert_model.py
```

This produces a `tfjs_model/` folder containing `model.json` +
`group1-shard*.bin` weight files. The script tries the direct export path
first; if `tensorflowjs_converter` errors out on the augmentation layers
(a known rough edge with Keras 3 RandomRotation/RandomZoom ops), it
automatically falls back to rebuilding an inference-only version of the
model that skips augmentation entirely (mathematically identical output at
inference time) and converts that instead.

## Step 2 — Drop files into your Vite project

```
your-voxspecs-repo/
  public/
    models/
      isl_words_model/        <- copy the whole tfjs_model/ folder here, rename it this
        model.json
        group1-shard1of*.bin
        ...
      word_class_names.json   <- copy the file you already have, unchanged
```

## Step 3 — Install browser dependencies

```bash
npm install @tensorflow/tfjs @mediapipe/tasks-vision
```

## Step 4 — Add the code

- Copy `useISLRecognition.ts` into `src/hooks/`
- Copy `DemoSection.tsx` into `src/components/` (or wherever your other
  section components live), and swap it in for the blank placeholder
  `<section id="demo">` in your page.

The component uses your existing `--accent`, `--accent-soft-bg`, and
`--accent-soft-border` CSS variables, so it should match the coral theme
without extra styling work.

## Notes / things worth knowing

- **Model size**: ~13.8MB of weights (MobileNetV2-based). The conversion
  script quantizes to float16, roughly halving that. First load will be a
  few seconds; the browser will cache it after that.
- **Hand landmarker model**: loaded from Google's CDN at runtime
  (`storage.googleapis.com/mediapipe-models/...`). If you want a fully
  offline/self-hosted build, that `.task` file can be downloaded and
  served from `public/` too — say the word and I'll adjust the code.
- **Mirroring**: the video is CSS-mirrored (`scaleX(-1)`) for a natural
  "selfie" feel, but hand detection runs on the *unmirrored* frame — no
  landmark math needed to compensate.
- **TTS**: uses the browser's built-in Web Speech API
  (`SpeechSynthesisUtterance`) instead of `pyttsx3`, since that's what's
  available client-side with no backend.
