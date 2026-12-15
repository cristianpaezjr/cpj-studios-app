import * as ImagePicker from "expo-image-picker";
import { Alert, Linking } from "react-native";
import { setAvatarUri } from "./avatar";

function alertPermission(kind: "photos" | "camera") {
  const what = kind === "photos" ? "photo library" : "camera";
  Alert.alert(
    "Permission needed",
    `Allow ${what} access in Settings to set your private profile picture.`,
    [
      { text: "Not now", style: "cancel" },
      { text: "Open Settings", onPress: () => void Linking.openSettings() },
    ]
  );
}

const PICK_OPTS: ImagePicker.ImagePickerOptions = {
  mediaTypes: ["images"],
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0.85,
};

export async function pickAvatarFromLibrary(): Promise<string | null> {
  const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!perm.granted) {
    alertPermission("photos");
    return null;
  }
  const result = await ImagePicker.launchImageLibraryAsync(PICK_OPTS);
  if (result.canceled || !result.assets[0]?.uri) return null;
  return setAvatarUri(result.assets[0].uri);
}

export async function pickAvatarFromCamera(): Promise<string | null> {
  const perm = await ImagePicker.requestCameraPermissionsAsync();
  if (!perm.granted) {
    alertPermission("camera");
    return null;
  }
  const result = await ImagePicker.launchCameraAsync(PICK_OPTS);
  if (result.canceled || !result.assets[0]?.uri) return null;
  return setAvatarUri(result.assets[0].uri);
}
