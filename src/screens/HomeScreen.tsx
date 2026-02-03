import React, { useState } from "react";
import { View, Button, TextInput } from "react-native";
import { api } from "../services/api";
import { socket } from "../services/socket";

export default function HomeScreen({ navigation }: any) {
  const [roomId, setRoomId] = useState("");

  const createMeeting = async () => {
    const res = await api.post("/api/room/create");
    const newRoomId = res.data.roomId;

    socket.emit("join-room", { roomId: newRoomId });

    navigation.navigate("Call", {
      roomId: newRoomId,
      isCaller: true,
    });
  };

  const joinMeeting = () => {
    if (!roomId) return;
    socket.emit("join-room", { roomId });
  };

  return (
    <View style={{ padding: 20 }}>
      <Button title="Create Meeting" onPress={createMeeting} />

      <TextInput
        placeholder="Enter Room ID"
        value={roomId}
        onChangeText={setRoomId}
        style={{ borderWidth: 1, marginVertical: 20, padding: 10 }}
      />

      <Button title="Join Meeting" onPress={joinMeeting} />
    </View>
  );
}
