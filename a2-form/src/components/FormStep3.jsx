import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateDraft,
  commitStep,
  prevStep,
  submitForm,
  resetForm,
} from "../store/formSlice";

export default function FormStep3() {
  const dispatch = useDispatch();
  const draft = useSelector((s) => s.form.draft[3]);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!draft.city) e.city = "City is required";
    if (!draft.country) e.country = "Country is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = () => {
    if (!validate()) return;
    dispatch(commitStep(3));
    dispatch(submitForm());
    alert("Submitted! Bạn có thể bấm 'In PDF' ở khung Preview.");
  };

  const onChange = (f, v) => {
    dispatch(updateDraft({ step: 3, field: f, value: v }));
    setErrors((prev) => ({ ...prev, [f]: "" }));
  };

  return (
    <div className="panel">
      <h2>Step 3 of 3</h2>
      <div className="field">
        <input
          value={draft.city}
          onChange={(e) => onChange("city", e.target.value)}
          placeholder="City"
        />
        {errors.city && <span className="error">{errors.city}</span>}
      </div>
      <div className="field">
        <input
          value={draft.country}
          onChange={(e) => onChange("country", e.target.value)}
          placeholder="Country"
        />
        {errors.country && <span className="error">{errors.country}</span>}
      </div>

      <div className="actions">
        <button className="btn" onClick={() => dispatch(prevStep())}>
          Back
        </button>
        <button className="btn success" onClick={onSubmit}>
          Submit
        </button>
        <button className="btn danger" onClick={() => dispatch(resetForm())}>
          Reset
        </button>
      </div>
    </div>
  );
}
