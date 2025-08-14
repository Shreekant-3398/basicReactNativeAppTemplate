import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Screen from "../Screen";
import BaseTopTab from "../topTabs/BaseTopTab";

const BottomTabs = createBottomTabNavigator();

/**
 * Bottom Tab Navigator
 */
function BaseBottomTab() {
  return (
    <BottomTabs.Navigator>
      <BottomTabs.Screen name="Home" children={() => <Screen label="Home" />} />
      <BottomTabs.Screen
        name="Portfolio"
        children={() => <Screen label="Portfolio" />}
      />
      <BottomTabs.Screen name="TopTabs" component={BaseTopTab} />
    </BottomTabs.Navigator>
  );
}

export default BaseBottomTab;
