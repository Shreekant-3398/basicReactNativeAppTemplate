import React from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import Screen from "../Screen";

const TopTabs = createMaterialTopTabNavigator();

function BaseTopTab() {
  return (
    <TopTabs.Navigator>
      <TopTabs.Screen
        name="TopTab1"
        children={() => <Screen label="Top Tab 1" />}
      />
      <TopTabs.Screen
        name="TopTab2"
        children={() => <Screen label="Top Tab 2" />}
      />
    </TopTabs.Navigator>
  );
}

export default BaseTopTab;
