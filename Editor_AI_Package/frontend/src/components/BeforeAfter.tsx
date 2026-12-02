type BeforeAfterProps = {
  originalImage: string;
  processedImage: string;
};

function BeforeAfter({
  originalImage,
  processedImage,
}: BeforeAfterProps) {
  return (
    <div className="before-after-container">
      <div className="comparison-panel">
        <div className="comparison-label">BEFORE</div>

        <div className="comparison-image">
          <img
            src={originalImage}
            alt="Original image before processing"
            className="comparison-photo"
          />
        </div>
      </div>

      <div className="comparison-panel">
        <div className="comparison-label">AFTER</div>

        <div className="comparison-image">
          <img
            src={processedImage}
            alt="Image after processing"
            className="comparison-photo"
          />
        </div>
      </div>
    </div>
  );
}

export default BeforeAfter;