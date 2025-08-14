// hooks/useSyncTheme.ts
import { useEffect } from "react";
import { useColorScheme } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store"; // adjust path
import { setAppliedTheme } from "../store/slices/themeSlice";

export function useSyncTheme() {
  const dispatch = useDispatch();
  const systemTheme = useColorScheme(); // "light" | "dark" | null
  const selectedMode = useSelector(
    (state: RootState) => state.theme.selectedMode
  );

  useEffect(() => {
    if (selectedMode === "system") {
      dispatch(setAppliedTheme(systemTheme === "dark" ? "dark" : "light"));
    } else {
      dispatch(setAppliedTheme(selectedMode));
    }
  }, [selectedMode, systemTheme, dispatch]);
}
