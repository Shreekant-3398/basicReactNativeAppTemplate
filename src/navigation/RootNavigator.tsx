import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import BaseDrawerNavigator from "./drawers/BaseDrawer";
import AuthStack from "./stacks/AuthStack";
import DashboardStack from "./stacks/DashboardStack";
import { Text } from "react-native";

const Stack = createNativeStackNavigator();

// Example states — these would normally come from Redux, Zustand, or Context
const isLoggedIn = false;

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isLoggedIn ? (
        <Stack.Screen name="Auth" component={AuthStack} />
      ) : (
        <Stack.Screen name="Dashboard" component={DashboardStack} />
      )}
    </Stack.Navigator>
  );
}
