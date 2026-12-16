import { useMemo } from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/src/theme/AppText";
import {
  GENDER_OPTIONS,
  setGender,
  setGenderPromptSeen,
  type Gender,
} from "@/src/profile/gender";
import { useTheme } from "@/src/theme/ThemeContext";

type Props = {
  visible: boolean;
  onDone: () => void;
};

export function GenderPromptSheet({ visible, onDone }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        backdrop: {
          flex: 1,
          backgroundColor: colors.overlay,
          justifyContent: "flex-end",
        },
        sheet: {
          backgroundColor: colors.surface,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          borderWidth: 1,
          borderColor: colors.line,
          paddingHorizontal: 20,
          paddingTop: 18,
          paddingBottom: 28,
          gap: 10,
        },
        title: { color: colors.text, fontSize: 18, fontWeight: "800" },
        hint: { color: colors.muted, fontSize: 13, lineHeight: 18, marginBottom: 6 },
        option: {
          backgroundColor: colors.bg,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: colors.line,
          paddingVertical: 14,
          paddingHorizontal: 16,
        },
        optionText: { color: colors.text, fontSize: 16, fontWeight: "700" },
        skip: { alignSelf: "center", paddingVertical: 12, paddingHorizontal: 16 },
        skipText: { color: colors.muted, fontWeight: "700", fontSize: 14 },
      }),
    [colors]
  );

  const pick = async (value: Gender) => {
    await setGender(value);
    onDone();
  };

  const skip = async () => {
    await setGenderPromptSeen();
    onDone();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={() => void skip()}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <Text style={styles.title}>How do you identify?</Text>
          <Text style={styles.hint}>
            Optional. Saved only on this device. We use it for splash quotes —
            never shared.
          </Text>
          {GENDER_OPTIONS.map((opt) => (
            <Pressable
              key={opt.value}
              style={styles.option}
              onPress={() => void pick(opt.value)}
              accessibilityRole="button"
              accessibilityLabel={opt.label}
            >
              <Text style={styles.optionText}>{opt.label}</Text>
            </Pressable>
          ))}
          <Pressable
            style={styles.skip}
            onPress={() => void skip()}
            accessibilityRole="button"
            accessibilityLabel="Skip for now"
          >
            <Text style={styles.skipText}>Skip for now</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
