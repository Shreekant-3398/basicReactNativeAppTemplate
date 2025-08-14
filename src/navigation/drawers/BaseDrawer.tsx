import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import Screen from "../Screen";
import BaseBottomTab from "../bottomTab/BaseBottomTab";

const Drawer = createDrawerNavigator();

/**
 * Drawer Navigator
 */
function BaseDrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Dashboard" component={BaseBottomTab} />
      <Drawer.Screen
        name="Settings"
        children={() => <Screen label="Settings" />}
      />
    </Drawer.Navigator>
  );
}

export default BaseDrawerNavigator;
