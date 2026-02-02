import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import IncomingCall from "../screens/IncomingCall";
import CallScreen from "../screens/CallScreen";
import { socket } from "../services/socket";
import { navigationRef, navigate } from "./navigationRef";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  useEffect(() => {
    socket.on("incoming-call", ({ roomId }) => {
      navigate("IncomingCall", { roomId });
    });

    return () => {
      socket.off("incoming-call");
    };
  }, []);

  return (
    // <NavigationContainer ref={navigationRef}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="IncomingCall" component={IncomingCall} />
        <Stack.Screen name="Call" component={CallScreen} />
      </Stack.Navigator>
    // </NavigationContainer>
  );
}
