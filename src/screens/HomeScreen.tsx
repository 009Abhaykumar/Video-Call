import React, { useState } from "react";
import { View, Button, TextInput } from "react-native";
import axios from "axios";
import { socket } from "../services/socket";

const API_URL = "https://1h3vps6n-5000.inc1.devtunnels.ms";

export default function HomeScreen({ navigation }: any) {
  const [roomId, setRoomId] = useState("");

  const createMeeting = async () => {
    const res = await axios.post(`${API_URL}/api/room/create`);
    const newRoomId = res.data.roomId;

    socket.emit("join-room", { roomId: newRoomId });
    navigation.navigate("Call", {
      roomId: newRoomId,
      isCaller: true,
    });
  };

  const joinMeeting = () => {
    socket.emit("join-room", { roomId });
  };

  return (
    <View style={{paddingTop:20, paddingVertical:20, paddingHorizontal:20}}>
      <Button title="Create Meeting" onPress={createMeeting} />

      <TextInput
        placeholder="Enter Room ID"
        value={roomId}
        onChangeText={setRoomId}
      />

      <Button title="Join Meeting" onPress={joinMeeting} />
    </View>
  );
}
