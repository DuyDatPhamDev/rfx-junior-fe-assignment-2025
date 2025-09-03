import React from "react";
import { useSelector } from "react-redux";

const labels = ["Personal Info", "Address", "Work Experience"];

export default function ProgressBar() {
  const step = useSelector((s) => s.form.step);

  return (
    <div className="stepper">
      {labels.map((label, i) => {
        const s = i + 1;
        const active = s <= step;
        return (
          <React.Fragment key={label}>
            <div className="step-item">
              <div className={`circle ${active ? "active" : ""}`}>{s}</div>
              <div className="sublabel">{label}</div>
            </div>
            {i < labels.length - 1 && (
              <div className="connector">
                <div className={`connector-fill ${s < step ? "filled" : ""}`} />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
