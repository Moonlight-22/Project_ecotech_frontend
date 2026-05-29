import React from "react";

export default function UploadView({ loading, uploadItems, extractedText, onAnalyze, onConfirm }) {
  return (
    <section className="wide-panel">
      <div className="panel-title">
        <h1>Image upload OCR</h1>
        <span>Receipt preview</span>
      </div>
      <div className="upload-box">
        <input type="file" accept="image/*" onChange={onAnalyze} />
        <p>Upload a receipt or food item photo and EcoTech will parse the results into inventory suggestions.</p>
      </div>
      {extractedText && <pre className="ocr-text">{extractedText}</pre>}
      {uploadItems.length > 0 && (
        <div className="detected-list">
          {uploadItems.map((item) => (
            <div className="detected-item" key={item.id}>
              <strong>{item.food_name}</strong>
              <span>{item.category}</span>
              <span>{item.carbon_kg} kg</span>
            </div>
          ))}
          <button className="green-button" type="button" onClick={onConfirm} disabled={loading}>
            Add detected items
          </button>
        </div>
      )}
    </section>
  );
}
