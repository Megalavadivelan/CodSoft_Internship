# Image Captioning AI

A simple, full-stack Image Captioning web app. Upload an image, click **Generate Caption**,
and a locally-run pretrained AI model (BLIP) describes what's in the picture.

Combines:
- **Computer Vision** — BLIP's vision encoder extracts visual features (objects, scene, activity).
- **NLP** — BLIP's text decoder turns those features into a natural-language sentence.

No external AI API is used — the model runs locally via Hugging Face Transformers.

## Project Structure

```
image-captioning-ai/
├── frontend/          React + Vite app
│   └── src/
│       ├── components/
│       │   ├── ImageUploader.jsx
│       │   ├── ImagePreview.jsx
│       │   ├── CaptionResult.jsx
│       │   └── Loading.jsx
│       ├── App.jsx
│       ├── main.jsx
│       └── App.css
└── backend/           Flask + PyTorch + Transformers API
    ├── app.py
    ├── requirements.txt
    └── model/
        └── caption_model.py
```

## Setup

### Backend (http://localhost:5000)

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

The first run will download the `Salesforce/blip-image-captioning-base` model
(~990MB) from Hugging Face — this can take a few minutes. The model is loaded
once at startup and reused for every request.

### Frontend (http://localhost:5173)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser. Make sure the backend is running
first, since the frontend calls `http://localhost:5000/api/caption`.

## API

**POST** `/api/caption`
Request: `multipart/form-data` with an `image` field.

Success response:
```json
{ "success": true, "caption": "a dog playing with a ball in a grassy field" }
```

Error response:
```json
{ "success": false, "error": "Please upload an image." }
```

## How It Works

```
User uploads image
      ↓
React frontend (preview + POST /api/caption)
      ↓
Flask backend (validate → open with Pillow)
      ↓
BLIP model
   ├── Vision encoder → extracts visual features
   └── Text decoder   → generates a caption from those features
      ↓
JSON response { caption }
      ↓
React displays the caption
```

### Why a pretrained model?
Training an image-captioning model from scratch requires huge datasets and
compute. BLIP (`Salesforce/blip-image-captioning-base`) is already trained on
millions of image-text pairs, so it can be used directly for high-quality
captions without any additional training — ideal for a simple, practical
project like this one.
