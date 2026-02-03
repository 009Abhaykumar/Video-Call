// import { PermissionsAndroid, Platform } from "react-native";

// export const requestCameraAndMic = async () => {
//   if (Platform.OS !== "android") return true;

//   try {
//     const granted = await PermissionsAndroid.requestMultiple([
//       PermissionsAndroid.PERMISSIONS.CAMERA,
//       PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
//     ]);

//     const cameraGranted =
//       granted[PermissionsAndroid.PERMISSIONS.CAMERA] ===
//       PermissionsAndroid.RESULTS.GRANTED;

//     const micGranted =
//       granted[PermissionsAndroid.PERMISSIONS.RECORD_AUDIO] ===
//       PermissionsAndroid.RESULTS.GRANTED;

//     return cameraGranted && micGranted;
//   } catch (err) {
//     console.warn(err);
//     return false;
//   }
// };


import { PermissionsAndroid, Platform } from "react-native";

export const requestPermissions = async () => {
  if (Platform.OS === "android") {
    await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.CAMERA,
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
    ]);
  }
};
