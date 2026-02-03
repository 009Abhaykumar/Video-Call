import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import IncomingCall from "../screens/IncomingCall";
import CallScreen from "../screens/CallScreen";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="IncomingCall" component={IncomingCall} />
      <Stack.Screen name="Call" component={CallScreen} />
    </Stack.Navigator>
  );
}
