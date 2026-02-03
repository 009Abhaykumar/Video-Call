import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/navigation/AppNavigator";

import { socket } from "./src/services/socket";

export default function App() {

  useEffect(() => {
    socket.connect();

    socket.on("incoming-call", ({ roomId }) => {
      console.log("Incoming call for room:", roomId);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}
