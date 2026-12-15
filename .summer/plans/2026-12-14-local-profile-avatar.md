# Local Profile Avatar Implementation Plan

> **For agentic workers:** implement this plan task-by-task, in order, checking off each step as it lands. Steps use checkbox (`- [ ]`) syntax for tracking. Execute inline with a review checkpoint after each task.

**Goal:** Let Me-tab viewers set a personal photo (library / camera / remove) that is copied into app document storage and never uploaded.

**Architecture:** `src/profile/avatar.ts` owns AsyncStorage path + file copy/delete. Me screen shows a circular avatar (faceless icon default), opens an action sheet on tap, and refreshes after pick/remove. No accounts or cloud sync.

**Tech Stack:** Expo SDK 58, `expo-image-picker` ~58, `expo-file-system` (new `File` / `Paths` API), AsyncStorage, Ionicons.

---

## File map

| File | Responsibility |
| --- | --- |
| `src/profile/avatar.ts` | Load/save/clear local avatar URI; pick+copy from library/camera |
| `src/profile/avatar.test.ts` | Unit tests for path helpers with mocked storage/FS |
| `src/components/ProfileAvatar.tsx` | Circular avatar UI: icon default, image when set, edit cue, press |
| `app/(tabs)/me.tsx` | Wire avatar load + action sheet |
| `app.json` | `expo-image-picker` plugin + permission strings |
| `package.json` | Add `expo-image-picker`, `expo-file-system` via `npx expo install` |

---

### Task 1: Install deps + app.json permissions

**Files:**
- Modify: `package.json`, `app.json`
- Lockfile updated by install

- [x] **Step 1: Install packages**

```bash
npx expo install expo-image-picker expo-file-system
```

Expected: packages resolve to SDK 58–compatible versions; no peer dependency errors.

- [ ] **Step 2: Add image-picker plugin to `app.json`**

In `expo.plugins`, add (keep existing plugins):

```json
[
  "expo-image-picker",
  {
    "photosPermission": "JRTV uses your photos so you can set a private profile picture on this device.",
    "cameraPermission": "JRTV uses your camera so you can take a private profile picture on this device.",
    "microphonePermission": false
  }
]
```

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json app.json
git commit -m "$(cat <<'EOF'
chore: add image picker deps for local profile avatar

EOF
)"
```

(If the project uses a different lockfile name, stage that instead.)

---

### Task 2: Avatar storage module + tests

**Files:**
- Create: `src/profile/avatar.ts`
- Create: `src/profile/avatar.test.ts`

- [ ] **Step 1: Write failing tests**

```ts
// src/profile/avatar.test.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getAvatarUri, setAvatarUri, clearAvatar } from "./avatar";

jest.mock("expo-file-system", () => {
  const existsMap = new Map<string, boolean>();
  class File {
    uri: string;
    constructor(...parts: unknown[]) {
      if (typeof parts[0] === "string" && parts.length === 1) {
        this.uri = parts[0] as string;
      } else {
        const name = String(parts[parts.length - 1]);
        this.uri = `file:///document/${name}`;
      }
    }
    get exists() {
      return existsMap.get(this.uri) ?? false;
    }
    async copy(dest: { uri: string }) {
      existsMap.set(dest.uri, true);
    }
    delete() {
      existsMap.delete(this.uri);
    }
  }
  return {
    File,
    Paths: { document: { uri: "file:///document/" } },
  };
});

beforeEach(async () => {
  await AsyncStorage.clear();
});

test("getAvatarUri returns null when unset", async () => {
  await expect(getAvatarUri()).resolves.toBeNull();
});

test("setAvatarUri stores path and getAvatarUri returns it when file exists", async () => {
  const uri = await setAvatarUri("file:///tmp/picked.jpg");
  expect(uri).toMatch(/profile-avatar/);
  await expect(getAvatarUri()).resolves.toBe(uri);
});

test("clearAvatar removes stored path", async () => {
  await setAvatarUri("file:///tmp/picked.jpg");
  await clearAvatar();
  await expect(getAvatarUri()).resolves.toBeNull();
});
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npx jest src/profile/avatar.test.ts
```

Expected: FAIL (module missing).

- [ ] **Step 3: Implement `src/profile/avatar.ts`**

```ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { File, Paths } from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import { Alert, Linking } from "react-native";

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
      // ignore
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
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npx jest src/profile/avatar.test.ts
```

Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add src/profile/avatar.ts src/profile/avatar.test.ts
git commit -m "$(cat <<'EOF'
feat: add local-only profile avatar storage

EOF
)"
```

---

### Task 3: ProfileAvatar component + Me wiring

**Files:**
- Create: `src/components/ProfileAvatar.tsx`
- Modify: `app/(tabs)/me.tsx`

- [ ] **Step 1: Create `ProfileAvatar`**

Circular pressable: Ionicons `person` when no `uri`; `Image` when `uri` set; small camera badge overlay; calls `onPress`.

```tsx
import { Image, Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/src/theme/ThemeContext";

type Props = {
  uri: string | null;
  onPress: () => void;
  size?: number;
};

export function ProfileAvatar({ uri, onPress, size = 52 }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Change profile picture"
      style={{ width: size, height: size }}
    >
      <View
        style={[
          styles.circle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: colors.accent,
          },
        ]}
      >
        {uri ? (
          <Image source={{ uri }} style={styles.image} />
        ) : (
          <Ionicons name="person" size={size * 0.48} color={colors.onAccent} />
        )}
      </View>
      <View
        style={[
          styles.badge,
          { backgroundColor: colors.surface, borderColor: colors.line },
        ]}
      >
        <Ionicons name="camera" size={12} color={colors.text} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  circle: {
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  image: { width: "100%", height: "100%" },
  badge: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
```

- [ ] **Step 2: Wire Me screen**

In `app/(tabs)/me.tsx`:

- Import `Alert`, `ActionSheetIOS`, `Platform`, `ProfileAvatar`, avatar helpers
- State: `avatarUri: string | null`
- On focus: also `getAvatarUri()` → set state
- `onAvatarPress`: show action sheet (iOS `ActionSheetIOS`; Android `Alert.alert` with buttons)
  - Library → `pickAvatarFromLibrary` → set state if non-null
  - Camera → `pickAvatarFromCamera` → set state if non-null
  - Remove (if uri) → `clearAvatar` → set null
- Replace hero avatar `View`/`Text` “JR” with `<ProfileAvatar uri={avatarUri} onPress={...} />`

- [ ] **Step 3: Typecheck**

```bash
npx tsc --noEmit
```

Expected: exit 0.

- [ ] **Step 4: Commit**

```bash
git add src/components/ProfileAvatar.tsx app/(tabs)/me.tsx
git commit -m "$(cat <<'EOF'
feat: wire local profile photo on Me tab

EOF
)"
```

---

### Task 4: Verify

- [ ] **Step 1:** `npx tsc --noEmit` — pass
- [ ] **Step 2:** `npx jest src/profile/avatar.test.ts` — pass
- [ ] **Step 3:** Manual: Me → tap avatar → library/camera/remove; reload app; photo still there; no network upload

---

## Spec coverage check

| Spec item | Task |
| --- | --- |
| Library + camera + remove | 2–3 |
| Copy into document dir + AsyncStorage path | 2 |
| Faceless icon default | 3 |
| Me only; name deferred | 3 |
| Permission alerts | 2 |
| app.json permissions; no mic | 1 |
| Never upload | 2 (local APIs only) |
