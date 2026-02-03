import React, { useEffect, useRef } from "react";
import { View, StyleSheet } from "react-native";
import {
  createAgoraRtcEngine,
  IRtcEngine,
  RtcSurfaceView,
} from "react-native-agora";
import { requestPermissions } from "../utils/permissions";
import { api } from "../services/api";

const APP_ID = "ac075395befb41729d00203d7f553935";

export default function CallScreen({ route }: any) {
  const { roomId } = route.params;
  const engineRef = useRef<IRtcEngine | null>(null);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      if (!mounted) return;
      await startCall();
    };

    init();

    return () => {
      mounted = false;
      // async cleanup ko void me wrap karo
      endCall().catch(() => { });
    };
  }, []);

  const startCall = async () => {
    await requestPermissions();

    const tokenRes = await api.get(
      `/api/token?channelName=${roomId}`
    );

    const engine = createAgoraRtcEngine();
    engineRef.current = engine;

    engine.initialize({ appId: APP_ID });
    engine.enableVideo();

    engine.joinChannel(
      tokenRes.data.token,
      roomId,
      0,
      {}
    );

    // start recording
    await api.post("/api/recording/start", { roomId });
  };

  const endCall = async () => {
    engineRef.current?.leaveChannel();
    engineRef.current?.release();

    await api.post("/api/recording/stop", { roomId });
  };

  return (
    <View style={styles.container}>
      <RtcSurfaceView
  canvas={{
    uid: 0,
    renderMode: RenderModeType.RenderModeFit,
  }}
  style={{ flex: 1 }}
/>

      {/* <RtcSurfaceView style={styles.video} canvas={{ uid: 0 }} /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  video: { flex: 1 },
});
