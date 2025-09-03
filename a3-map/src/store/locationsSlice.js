import { createSlice } from "@reduxjs/toolkit";
import data from "../data/locations.json";

const initialState = {
  all: data,
  filtered: data,
  selected: null,
  search: "",
  sort: null,
  highlightedId: null,
};

const locationsSlice = createSlice({
  name: "locations",
  initialState,
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload.toLowerCase();
      state.filtered = state.all.filter((loc) =>
        loc.name.toLowerCase().includes(state.search)
      );
    },
    setSort: (state, action) => {
      state.sort = action.payload;
      state.filtered = [...state.filtered].sort((a, b) =>
        action.payload === "asc" ? a.rating - b.rating : b.rating - a.rating
      );
    },
    selectLocation: (state, action) => {
      state.selected = action.payload;
      state.highlightedId = action.payload.id;
    },
    highlightLocation: (state, action) => {
      state.highlightedId = action.payload;
    },
  },
});

export const { setSearch, setSort, selectLocation, highlightLocation } =
  locationsSlice.actions;
export default locationsSlice.reducer;
