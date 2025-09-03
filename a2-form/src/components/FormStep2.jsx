import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateDraft,
  commitStep,
  nextStep,
  prevStep,
  resetForm,
} from "../store/formSlice";

export default function FormStep2() {
  const dispatch = useDispatch();
  const draft = useSelector((s) => s.form.draft[2]);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!draft.address) e.address = "Address is required";
    const phoneRe = /^\d{10}$/;
    if (!draft.phone) e.phone = "Phone is required";
    else if (!phoneRe.test(draft.phone)) e.phone = "Phone must be 10 digits";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onContinue = () => {
    if (!validate()) return;
    dispatch(commitStep(2));
    dispatch(nextStep());
  };

  const onChange = (f, v) => {
    dispatch(updateDraft({ step: 2, field: f, value: v }));
    setErrors((prev) => ({ ...prev, [f]: "" }));
  };

  return (
    <div className="panel">
      <h2>Step 2 of 3</h2>
      <div className="field">
        <input
          value={draft.address}
          onChange={(e) => onChange("address", e.target.value)}
          placeholder="Address"
        />
        {errors.address && <span className="error">{errors.address}</span>}
      </div>
      <div className="field">
        <input
          value={draft.phone}
          onChange={(e) => onChange("phone", e.target.value)}
          placeholder="Phone (10 digits)"
        />
        {errors.phone && <span className="error">{errors.phone}</span>}
      </div>

      <div className="actions">
        <button className="btn" onClick={() => dispatch(prevStep())}>
          Back
        </button>
        <button className="btn primary" onClick={onContinue}>
          Continue
        </button>
        <button className="btn danger" onClick={() => dispatch(resetForm())}>
          Reset
        </button>
      </div>
    </div>
  );
}
