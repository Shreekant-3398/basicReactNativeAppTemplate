import React from "react";
import { StatusBar, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Provider, useSelector } from "react-redux";
import { store } from "./src/store";
import type { RootState } from "./src/store";
import { useSyncTheme } from "./src/hooks/useSyncTheme";
import { NavigationContainer } from "@react-navigation/native";
import RootNavigator from "./src/navigation/RootNavigator";
import "./global.css";

/**
 * This wrapper will handle SafeArea, pull-to-refresh, and theme globally.
 * Children screens can just render their content without repeating this.
 */
const AppWrapper = ({ children }: { children: React.ReactNode }) => {
  const { appliedTheme } = useSelector((state: RootState) => state.theme);

  useSyncTheme();

  return (
    <SafeAreaProvider>
      <SafeAreaView
        className={`flex-1 ${appliedTheme === "dark" ? "dark" : ""}`}
      >
        <StatusBar barStyle={"dark-content"} backgroundColor={"#ff0000"} />
        {children}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <AppWrapper>
          <RootNavigator />
        </AppWrapper>
      </NavigationContainer>
    </Provider>
  );
};

export default App;
