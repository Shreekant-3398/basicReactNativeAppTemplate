// store/themeSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ThemeMode = "light" | "dark" | "system";
export type AppliedTheme = "light" | "dark";

interface ThemeState {
  selectedMode: ThemeMode; // what the user selected
  appliedTheme: AppliedTheme; // final theme applied
}

const initialState: ThemeState = {
  selectedMode: "light",
  appliedTheme: "light", // default
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.selectedMode = action.payload;
    },
    setAppliedTheme: (state, action: PayloadAction<AppliedTheme>) => {
      state.appliedTheme = action.payload;
    },
    toggleTheme: (state) => {
      if (state.selectedMode === "system") state.selectedMode = "light";
      else if (state.selectedMode === "light") state.selectedMode = "dark";
      else state.selectedMode = "system";
    },
  },
});

export const { setThemeMode, setAppliedTheme, toggleTheme } =
  themeSlice.actions;
export default themeSlice.reducer;
