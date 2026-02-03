import React from "react";
import { View, Text, Button } from "react-native";
import { socket } from "../services/socket";

export default function IncomingCall({ route, navigation }: any) {
  const { roomId } = route.params;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>📞 Incoming Call</Text>

      <Button
        title="Accept"
        onPress={() => {
          socket.emit("accept-call", { roomId });
          navigation.replace("Call", {
            roomId,
            isCaller: false,
          });
        }}
      />

      <Button title="Reject" onPress={() => navigation.goBack()} />
    </View>
  );
}
