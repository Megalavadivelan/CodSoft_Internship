"""
caption_model.py
-----------------
This module wraps the pretrained Salesforce BLIP model
(Bootstrapping Language-Image Pre-training) from Hugging Face.

BLIP is a single model that internally combines:
  1. A Computer Vision component (a Vision Transformer) that looks at the
     image and extracts visual features (objects, scene, activities, etc.)
  2. A Natural Language Generation component (a text decoder) that turns
     those visual features into a natural-language sentence.

This satisfies the "Computer Vision + NLP" requirement of the Image
Captioning task without needing to train or wire up two separate models.
"""

from PIL import Image
from transformers import BlipProcessor, BlipForConditionalGeneration
import torch


class CaptionModel:
    """
    A thin wrapper around the pretrained BLIP image-captioning model.

    The model + processor are loaded ONCE when this class is instantiated
    (see app.py, where a single global instance is created at server
    startup). This avoids the expensive cost of reloading the model
    weights on every incoming request.
    """

    def __init__(self, model_name: str = "Salesforce/blip-image-captioning-base"):
        # Use GPU if available, otherwise fall back to CPU.
        self.device = "cuda" if torch.cuda.is_available() else "cpu"

        print(f"[CaptionModel] Loading BLIP processor and model on '{self.device}'...")

        # The processor handles image preprocessing (resizing, normalizing,
        # converting to tensors) so the image is in the exact format the
        # model expects.
        self.processor = BlipProcessor.from_pretrained(model_name)

        # The model itself: a vision encoder + text decoder combined.
        self.model = BlipForConditionalGeneration.from_pretrained(model_name)
        self.model.to(self.device)
        self.model.eval()  # inference mode (no gradient updates)

        print("[CaptionModel] Model loaded and ready.")

    def generate_caption(self, image: Image.Image) -> str:
        """
        Given a PIL Image, run it through BLIP's vision encoder to extract
        visual features, then through the text decoder to generate a
        natural-language caption describing the image.
        """
        # Make sure the image is in RGB format (handles PNGs with alpha
        # channels, grayscale images, etc.)
        image = image.convert("RGB")

        # 1. VISION STEP: preprocess the raw image into the tensor format
        #    BLIP's vision encoder expects.
        inputs = self.processor(images=image, return_tensors="pt").to(self.device)

        # 2. VISION + LANGUAGE STEP: the model internally extracts visual
        #    features from the pixel values, then autoregressively
        #    generates a token-by-token caption describing those features.
        with torch.no_grad():
            output_ids = self.model.generate(
                **inputs,
                max_new_tokens=40,
                num_beams=4,  # beam search for a more coherent sentence
            )

        # 3. LANGUAGE STEP: decode the generated token ids back into a
        #    human-readable sentence.
        caption = self.processor.decode(output_ids[0], skip_special_tokens=True)

        return caption.strip()
