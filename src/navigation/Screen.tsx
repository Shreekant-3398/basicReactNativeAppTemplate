import React from "react";
import { View, Text } from "react-native";

// Simple placeholder component
const Screen = ({ label }: { label: string }) => (
  <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
    <Text style={{ fontSize: 20 }}>{label}</Text>
  </View>
);

export default Screen;
