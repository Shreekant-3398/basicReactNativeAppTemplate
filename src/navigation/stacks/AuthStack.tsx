import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Sample placeholder screen
import LoginScreen from "../../screens/Auth/LoginScreen";

export type AuthStackParamList = {
  Login: undefined;
  OTP: { phoneNumber: string }; // Example param
  Register: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false, // Hide header globally, can enable per screen
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}
