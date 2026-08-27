import { useRef } from "react";

function ImageUploader({ onImageSelected, onError }) {
  const inputRef = useRef(null);

  const ACCEPTED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

  const validateAndSend = (file) => {
    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      onError("Only JPG, JPEG, PNG and WEBP images are supported.");
      return;
    }

    onImageSelected(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    validateAndSend(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    validateAndSend(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div
      className="upload-area"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onClick={() => inputRef.current.click()}
    >
      <p className="upload-text">
        Drag &amp; drop an image here, or <span className="upload-link">browse</span>
      </p>
      <p className="upload-hint">Supports JPG, JPEG, PNG, WEBP</p>
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        onChange={handleFileChange}
        hidden
      />
    </div>
  );
}

export default ImageUploader;
