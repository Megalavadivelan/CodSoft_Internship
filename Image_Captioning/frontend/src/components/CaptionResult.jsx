
function CaptionResult({ caption }) {
  if (!caption) return null;

  return (
    <div className="caption-result">
      <h3>Generated Caption</h3>
      <p className="caption-text">"{caption}"</p>
    </div>
  );
}

export default CaptionResult;
