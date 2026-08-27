
function ImagePreview({ imageUrl }) {
  if (!imageUrl) return null;

  return (
    <div className="image-preview">
      <img src={imageUrl} alt="Selected preview" />
    </div>
  );
}

export default ImagePreview;
