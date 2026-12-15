import AsyncStorage from "@react-native-async-storage/async-storage";
import { File, Paths } from "expo-file-system";

const STORAGE_KEY = "jrtv.localAvatarPath";
const AVATAR_FILENAME = "profile-avatar.jpg";

function avatarFile(): File {
  return new File(Paths.document, AVATAR_FILENAME);
}

export async function getAvatarUri(): Promise<string | null> {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const file = new File(stored);
    if (!file.exists) {
      await AsyncStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return file.uri;
  } catch {
    return null;
  }
}

export async function setAvatarUri(sourceUri: string): Promise<string> {
  const dest = avatarFile();
  if (dest.exists) {
    try {
      dest.delete();
    } catch {
      // ignore stale file cleanup failures
    }
  }
  const source = new File(sourceUri);
  await source.copy(dest);
  await AsyncStorage.setItem(STORAGE_KEY, dest.uri);
  return dest.uri;
}

export async function clearAvatar(): Promise<void> {
  try {
    const dest = avatarFile();
    if (dest.exists) dest.delete();
  } catch {
    // ignore
  }
  await AsyncStorage.removeItem(STORAGE_KEY);
}
