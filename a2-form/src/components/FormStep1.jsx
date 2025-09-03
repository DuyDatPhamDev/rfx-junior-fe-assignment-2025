import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateDraft,
  commitStep,
  nextStep,
  resetForm,
} from "../store/formSlice";

export default function FormStep1() {
  const dispatch = useDispatch();
  const draft = useSelector((s) => s.form.draft[1]);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!draft.name) e.name = "Name is required";
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!draft.email) e.email = "Email is required";
    else if (!emailRe.test(draft.email)) e.email = "Email is invalid";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onContinue = () => {
    if (!validate()) return;
    dispatch(commitStep(1));
    dispatch(nextStep());
  };

  const onChange = (f, v) => {
    dispatch(updateDraft({ step: 1, field: f, value: v }));
    setErrors((prev) => ({ ...prev, [f]: "" }));
  };

  return (
    <div className="panel">
      <h2>Step 1 of 3</h2>
      <div className="field">
        <input
          value={draft.name}
          onChange={(e) => onChange("name", e.target.value)}
          placeholder="Name"
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>
      <div className="field">
        <input
          value={draft.email}
          onChange={(e) => onChange("email", e.target.value)}
          placeholder="Email"
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="actions">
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
