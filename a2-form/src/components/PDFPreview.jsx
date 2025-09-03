import React, { useRef } from "react";
import { useSelector } from "react-redux";
import { selectPreviewData, selectSubmitted } from "../store/formSlice";

export default function PDFPreview() {
  const data = useSelector(selectPreviewData);
  const submitted = useSelector(selectSubmitted);
  const ref = useRef(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="preview-card">
      <div className="preview-header">
        <h3>PDF Preview</h3>
        {submitted && (
          <button className="btn primary" onClick={handlePrint}>
            In PDF
          </button>
        )}
      </div>

      <div id="pdfPreview" ref={ref} className="preview-body">
        <p>
          <b>Name:</b> {data.name || ""}
        </p>
        <p>
          <b>Email:</b> {data.email || ""}
        </p>
        <p>
          <b>Address:</b> {data.address || ""}
        </p>
        <p>
          <b>Phone:</b> {data.phone || ""}
        </p>
        <p>
          <b>City:</b> {data.city || ""}
        </p>
        <p>
          <b>Country:</b> {data.country || ""}
        </p>
      </div>
    </div>
  );
}
