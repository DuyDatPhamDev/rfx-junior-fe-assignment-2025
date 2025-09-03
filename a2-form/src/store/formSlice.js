import { createSlice } from "@reduxjs/toolkit";

const emptyDraft = {
  1: { name: "", email: "" },
  2: { address: "", phone: "" },
  3: { city: "", country: "" },
};

const emptySaved = { 1: {}, 2: {}, 3: {} };

const initialState = {
  step: 1,
  draft: JSON.parse(JSON.stringify(emptyDraft)),
  saved: JSON.parse(JSON.stringify(emptySaved)),
  submitted: false,
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    updateDraft: (state, action) => {
      const { step, field, value } = action.payload;
      state.draft[step][field] = value;
    },
    commitStep: (state, action) => {
      const step = action.payload;
      state.saved[step] = { ...state.saved[step], ...state.draft[step] };
    },
    nextStep: (state) => {
      if (state.step < 3) state.step += 1;
    },
    prevStep: (state) => {
      if (state.step > 1) state.step -= 1;
    },
    submitForm: (state) => {
      state.saved[3] = { ...state.saved[3], ...state.draft[3] };
      state.submitted = true;
    },
    resetForm: () => initialState,
  },
});

export const {
  updateDraft,
  commitStep,
  nextStep,
  prevStep,
  submitForm,
  resetForm,
} = formSlice.actions;

export const selectPreviewData = (state) => ({
  ...state.form.saved[1],
  ...state.form.saved[2],
  ...state.form.saved[3],
});
export const selectSubmitted = (state) => state.form.submitted;
export default formSlice.reducer;
