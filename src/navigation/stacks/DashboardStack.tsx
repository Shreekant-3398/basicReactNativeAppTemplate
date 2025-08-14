import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Example placeholder screens
import DashboardHomeScreen from "../../screens/Dashboard/DashboardHomeScreen";
import { Text } from "react-native";

export type DashboardStackParamList = {
  DashboardHome: undefined;
  Portfolio: undefined;
  Transactions: undefined;
};

const Stack = createNativeStackNavigator<DashboardStackParamList>();

export default function DashboardStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false, // Change if you want a header
      }}
    >
      <Stack.Screen name="DashboardHome" component={DashboardHomeScreen} />
    </Stack.Navigator>
  );
}
