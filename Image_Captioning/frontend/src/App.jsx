import { useState } from "react";
import axios from "axios";
import ImageUploader from "./components/ImageUploader.jsx";
import ImagePreview from "./components/ImagePreview.jsx";
import CaptionResult from "./components/CaptionResult.jsx";
import Loading from "./components/Loading.jsx";

// The Flask backend runs on http://localhost:5000
const API_URL = "http://localhost:5000/api/caption";

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [caption, setCaption] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleImageSelected = (file) => {
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setCaption("");
    setError("");
  };

  const handleError = (message) => {
    setError(message);
    setCaption("");
  };

  const handleGenerateCaption = async () => {
    if (!selectedFile) {
      setError("Please upload an image.");
      return;
    }

    setIsLoading(true);
    setError("");
    setCaption("");

    // Send the image to the Flask backend as multipart/form-data.
    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      const response = await axios.post(API_URL, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data.success) {
        setCaption(response.data.caption);
      } else {
        setError(response.data.error || "Unable to generate caption.");
      }
    } catch (err) {
      const backendError = err.response?.data?.error;
      setError(backendError || "Something went wrong while contacting the server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="card">
        <header className="header">
          <h1>Image Captioning AI</h1>
          <p className="subtitle">
            Generate meaningful captions from your images using Artificial Intelligence
          </p>
        </header>

        <ImageUploader onImageSelected={handleImageSelected} onError={handleError} />

        <ImagePreview imageUrl={previewUrl} />

        {error && <p className="error-message">{error}</p>}

        <button
          className="generate-btn"
          onClick={handleGenerateCaption}
          disabled={!selectedFile || isLoading}
        >
          Generate Caption
        </button>

        {isLoading && <Loading />}

        {!isLoading && caption && <CaptionResult caption={caption} />}
      </div>
    </div>
  );
}

export default App;
