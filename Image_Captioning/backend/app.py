"""
app.py
------
Flask backend for the Image Captioning AI app.

Flow:
  1. Load the pretrained BLIP model ONCE when the server starts.
  2. Expose a POST /api/caption endpoint that:
       - receives an uploaded image (multipart/form-data)
       - validates it
       - opens it with Pillow
       - passes it to the BLIP model
       - returns the generated caption as JSON
"""

import os
from io import BytesIO

from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image, UnidentifiedImageError

from model.caption_model import CaptionModel

# ----------------------------------------------------------------------
# App setup
# ----------------------------------------------------------------------
app = Flask(__name__)

# Allow the React dev server (http://localhost:5173) to call this API
# without running into CORS errors during local development.
CORS(app, resources={r"/api/*": {"origins": "*"}})

ALLOWED_EXTENSIONS = {"jpg", "jpeg", "png", "webp"}
MAX_FILE_SIZE_MB = 10
app.config["MAX_CONTENT_LENGTH"] = MAX_FILE_SIZE_MB * 1024 * 1024

# ----------------------------------------------------------------------
# Load the AI model ONCE at server startup (not per-request).
# This is the most important performance requirement of this backend.
# ----------------------------------------------------------------------
print("Starting Image Captioning AI backend...")
caption_model = CaptionModel()


def is_allowed_file(filename: str) -> bool:
    """Check the uploaded file's extension against the supported list."""
    if "." not in filename:
        return False
    ext = filename.rsplit(".", 1)[1].lower()
    return ext in ALLOWED_EXTENSIONS


@app.route("/api/caption", methods=["POST"])
def generate_caption():
    """
    Receives an uploaded image and returns an AI-generated caption.

    Expected request: multipart/form-data with a field named "image".
    """
    # 1. Validate that an image was actually sent.
    if "image" not in request.files:
        return jsonify({"success": False, "error": "Please upload an image."}), 400

    file = request.files["image"]

    if file.filename == "":
        return jsonify({"success": False, "error": "Please upload an image."}), 400

    # 2. Validate the file extension.
    if not is_allowed_file(file.filename):
        return jsonify({
            "success": False,
            "error": "Only JPG, JPEG, PNG and WEBP images are supported."
        }), 400

    # 3. Validate that the file is actually a readable image, and run it
    #    through the AI model.
    try:
        image_bytes = file.read()
        image = Image.open(BytesIO(image_bytes))
        image.load()  # force Pillow to fully read the image data
    except UnidentifiedImageError:
        return jsonify({
            "success": False,
            "error": "The uploaded file could not be read as an image."
        }), 400
    except Exception:
        return jsonify({
            "success": False,
            "error": "Unable to process the uploaded image."
        }), 400

    try:
        caption = caption_model.generate_caption(image)
    except Exception as e:
        print(f"[ERROR] Caption generation failed: {e}")
        return jsonify({
            "success": False,
            "error": "Unable to generate caption."
        }), 500

    return jsonify({"success": True, "caption": caption}), 200


@app.route("/api/health", methods=["GET"])
def health_check():
    """Simple endpoint to verify the server is running."""
    return jsonify({"status": "ok"}), 200


if __name__ == "__main__":
    # Backend runs on http://localhost:5000
    # Frontend (Vite dev server) runs on http://localhost:5173
    app.run(host="0.0.0.0", port=5000, debug=True, use_reloader=False)
