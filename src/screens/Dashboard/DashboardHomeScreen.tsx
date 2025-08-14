import React from "react";
import { View, Text, Button } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { DashboardStackParamList } from "../../navigation/stacks/DashboardStack";

type Props = NativeStackScreenProps<DashboardStackParamList, "DashboardHome">;

export default function DashboardHomeScreen({ navigation }: Props) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text className="text-white">Dashboard Home</Text>
      <Button
        title="Go to Portfolio"
        onPress={() => navigation.navigate("Portfolio")}
      />
      <Button
        title="Go to Transactions"
        onPress={() => navigation.navigate("Transactions")}
      />
    </View>
  );
}
