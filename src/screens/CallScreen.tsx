import React from "react";
import { View, Text } from "react-native";

export default function CallScreen({ route }: any) {
  const { roomId, isCaller } = route.params;

  return (
    <View style={{paddingTop:20,paddingVertical:20, paddingHorizontal:20}}>
      <Text>Room ID: {roomId}</Text>
      <Text>{isCaller ? "Caller" : "Receiver"}</Text>
    </View>
  );
}
