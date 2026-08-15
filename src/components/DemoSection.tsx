import { useISLRecognition } from "../hooks/useISLRecognition";

export default function DemoSection() {
  const {
    videoRef,
    debugCanvasRef, // TEMP DEBUG — remove once accuracy issue is resolved
    state,
    startCamera,
    stopCamera,
    clearText,
    backspace,
  } = useISLRecognition();

  return (
    <section id="demo" className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Try the Demo
        </h2>
        <p className="mt-3 text-gray-600">
          Show an ISL word sign to your camera — VoxSpecs will recognize it
          and speak it aloud.
        </p>
      </div>

      <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6">
        {/* Camera feed */}
        <div className="relative aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-lg">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover [transform:scaleX(-1)]"
          />

          {!state.isCameraOn && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900/60">
              <button
                onClick={startCamera}
                disabled={state.isLoading}
                className="px-6 py-3 rounded-full font-medium text-white disabled:opacity-60"
                style={{ backgroundColor: "var(--accent)" }}
              >
                {state.isLoading ? "Loading model…" : "Start Camera"}
              </button>
            </div>
          )}

          {state.error && (
            <div className="absolute inset-x-0 bottom-0 bg-red-600/90 text-white text-sm p-2">
              {state.error}
            </div>
          )}

          {/* TEMP DEBUG: exact 160x160 image being fed to the model.
              Delete this block (and debugCanvasRef) once accuracy is fixed. */}
          <canvas
            ref={debugCanvasRef}
            width={160}
            height={160}
            className="absolute top-2 right-2 w-20 h-20 rounded-lg border-2 border-white shadow-lg"
          />
        </div>

        {/* Prediction + live captions */}
        <div className="flex flex-col gap-4">
          <div
            className="rounded-2xl p-5 border"
            style={{
              borderColor: "var(--accent-soft-border)",
              backgroundColor: "var(--accent-soft-bg)",
            }}
          >
            <p className="text-sm text-gray-500 mb-1">Detected sign</p>
            <p className="text-3xl font-bold" style={{ color: "var(--accent)" }}>
              {state.currentWord}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Confidence: {(state.confidence * 100).toFixed(1)}%
            </p>
            <div className="w-full h-2 bg-white rounded-full mt-3 overflow-hidden">
              <div
                className="h-full transition-all duration-100"
                style={{
                  width: `${state.holdProgress * 100}%`,
                  backgroundColor: "var(--accent)",
                }}
              />
            </div>
          </div>

          <div className="rounded-2xl p-5 border border-gray-200 flex-1 flex flex-col">
            <p className="text-sm text-gray-500 mb-1">Live captions</p>
            <p className="text-lg text-gray-900 min-h-[3rem] flex-1">
              {state.typedText || "…"}
            </p>
            <div className="flex gap-2 mt-3">
              <button
                onClick={backspace}
                className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 hover:bg-gray-50"
              >
                Backspace
              </button>
              <button
                onClick={clearText}
                className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 hover:bg-gray-50"
              >
                Clear
              </button>
              {state.isCameraOn && (
                <button
                  onClick={stopCamera}
                  className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 hover:bg-gray-50 ml-auto"
                >
                  Stop Camera
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
