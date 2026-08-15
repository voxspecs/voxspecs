"""
VoxSpecs — ISL word model -> TensorFlow.js conversion script.

Run this LOCALLY, in the same Python environment where isl_word_app.py
already works (it already has `tensorflow` installed). NOT meant to run
in the browser.

    pip install tensorflowjs
    python convert_model.py

Produces a `tfjs_model/` folder. Copy that folder into your Vite project as:
    public/models/isl_words_model/
"""

import os
import shutil
import subprocess
import sys

import tensorflow as tf

MODEL_PATH = "isl_words_model.keras"   # adjust path if it's elsewhere
SAVED_MODEL_DIR = "isl_saved_model"
TFJS_OUTPUT_DIR = "tfjs_model"


def run_converter(saved_model_dir: str, output_dir: str) -> None:
    cmd = [
        sys.executable,
        "-m",
        "tensorflowjs.converters.converter",
        "--input_format=tf_saved_model",
        "--output_format=tfjs_graph_model",
        "--signature_name=serving_default",
        "--saved_model_tags=serve",
        "--quantize_float16=*",
        saved_model_dir,
        output_dir,
    ]
    print("\n$", " ".join(cmd))
    subprocess.run(cmd, check=True)


def build_inference_only_model(model: tf.keras.Model) -> tf.keras.Model:
    """
    Fallback: rebuild the model skipping the RandomRotation/RandomZoom/
    RandomTranslation/RandomContrast augmentation block, which is only
    ever active during training and sometimes trips up the TF.js
    converter. Mathematically identical output at inference time.
    """
    mobilenet = model.get_layer("mobilenetv2_1.00_160")
    gap = model.get_layer("global_average_pooling2d")
    dense = model.get_layer("dense")
    dropout = model.get_layer("dropout")
    dense_1 = model.get_layer("dense_1")
    dropout_1 = model.get_layer("dropout_1")
    dense_2 = model.get_layer("dense_2")

    inp = tf.keras.Input(shape=(160, 160, 3), name="input_image")
    x = tf.keras.layers.Rescaling(scale=1.0 / 127.5, offset=-1.0)(inp)
    x = mobilenet(x, training=False)
    x = gap(x)
    x = dense(x)
    x = dropout(x, training=False)
    x = dense_1(x)
    x = dropout_1(x, training=False)
    out = dense_2(x)

    return tf.keras.Model(inp, out, name="isl_words_inference")


def main() -> None:
    print(f"Loading {MODEL_PATH} ...")
    model = tf.keras.models.load_model(MODEL_PATH)
    model.summary()

    if os.path.exists(SAVED_MODEL_DIR):
        shutil.rmtree(SAVED_MODEL_DIR)
    if os.path.exists(TFJS_OUTPUT_DIR):
        shutil.rmtree(TFJS_OUTPUT_DIR)

    print(f"\nExporting SavedModel (direct) to {SAVED_MODEL_DIR} ...")
    model.export(SAVED_MODEL_DIR)

    try:
        run_converter(SAVED_MODEL_DIR, TFJS_OUTPUT_DIR)
    except subprocess.CalledProcessError:
        print(
            "\nDirect conversion failed (likely the augmentation layers). "
            "Rebuilding an inference-only model and retrying...\n"
        )
        shutil.rmtree(SAVED_MODEL_DIR)
        shutil.rmtree(TFJS_OUTPUT_DIR, ignore_errors=True)

        inference_model = build_inference_only_model(model)
        inference_model.summary()
        inference_model.export(SAVED_MODEL_DIR)
        run_converter(SAVED_MODEL_DIR, TFJS_OUTPUT_DIR)

    print("\nDone.")
    print(f"Copy the '{TFJS_OUTPUT_DIR}' folder into your Vite project as:")
    print("  public/models/isl_words_model/")
    print("Also copy word_class_names.json, unchanged, into:")
    print("  public/models/word_class_names.json")


if __name__ == "__main__":
    try:
        main()
    except FileNotFoundError:
        print(f"Could not find {MODEL_PATH} — place this script next to the model file, "
              f"or edit MODEL_PATH at the top of the script.", file=sys.stderr)
        sys.exit(1)
