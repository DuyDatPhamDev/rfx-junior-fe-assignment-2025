import React from "react";
import { useSelector } from "react-redux";
import ProgressBar from "./components/ProgressBar";
import FormStep1 from "./components/FormStep1";
import FormStep2 from "./components/FormStep2";
import FormStep3 from "./components/FormStep3";
import PDFPreview from "./components/PDFPreview";
import "./App.css";

export default function App() {
  const step = useSelector((s) => s.form.step);

  return (
    <div className="layout">
      <div className="left">
        <h1 className="title">Multi-Step Form</h1>
        <ProgressBar />
        {step === 1 && <FormStep1 />}
        {step === 2 && <FormStep2 />}
        {step === 3 && <FormStep3 />}
      </div>

      <div className="right">
        <PDFPreview />
      </div>
    </div>
  );
}
