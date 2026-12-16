import { useCallback, useMemo, useState } from "react";
import { ActionSheetIOS, Alert, Modal, Platform, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { Text, TextInput } from "@/src/theme/AppText";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ContinueWatchingRow } from "@/src/components/ContinueWatchingRow";
import { ProfileAvatar } from "@/src/components/ProfileAvatar";
import { ScreenHeader } from "@/src/components/ScreenHeader";
import { SocialLinksGrid } from "@/src/components/SocialLinksGrid";
import { ShopSheet } from "@/src/components/ShopSheet";
import { StudioPassSheet } from "@/src/components/StudioPassSheet";
import { TicketCard } from "@/src/components/TicketCard";
import { TicketPacksSheet } from "@/src/components/TicketPacksSheet";
import { fetchSocialLinks, fetchTitles } from "@/src/catalog/queries";
import { loadTitlesCache } from "@/src/catalog/cache";
import {
  getContinueItems,
  resumeHref,
  type ContinueItem,
} from "@/src/library/continue";
import { clearContinueItem } from "@/src/library/storage";
import { LEGAL_DOC_LIST } from "@/src/legal/documents";
import { getTicketBalance } from "@/src/monetization/wallet";
import { clearAvatar, getAvatarUri } from "@/src/profile/avatar";
import {
  DEFAULT_DISPLAY_NAME,
  MAX_DISPLAY_NAME_CHANGES,
  getDisplayName,
  getNameChangeStatus,
  setDisplayName,
  type NameChangeStatus,
} from "@/src/profile/displayName";
import {
  pickAvatarFromCamera,
  pickAvatarFromLibrary,
} from "@/src/profile/pickAvatar";
import {
  DEFAULT_USERNAME,
  MAX_USERNAME_CHANGES,
  USERNAME_MAX,
  USERNAME_MIN,
  formatUsername,
  getUsername,
  getUsernameChangeStatus,
  isValidUsernameDraft,
  setUsername,
  type UsernameChangeStatus,
} from "@/src/profile/username";
import {
  GENDER_OPTIONS,
  genderLabel,
  getGenderOrNull,
  setGender,
  type Gender,
} from "@/src/profile/gender";
import { useTheme } from "@/src/theme/ThemeContext";
import type { SocialLink, Title } from "@/src/types/content";

export default function MeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [balance, setBalance] = useState(0);
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [displayName, setDisplayNameState] = useState(DEFAULT_DISPLAY_NAME);
  const [nameDraft, setNameDraft] = useState(DEFAULT_DISPLAY_NAME);
  const [nameStatus, setNameStatus] = useState<NameChangeStatus>({
    used: 0,
    remaining: MAX_DISPLAY_NAME_CHANGES,
    max: MAX_DISPLAY_NAME_CHANGES,
    canChange: true,
  });
  const [nameEditorOpen, setNameEditorOpen] = useState(false);
  const [username, setUsernameState] = useState(DEFAULT_USERNAME);
  const [usernameDraft, setUsernameDraft] = useState(DEFAULT_USERNAME);
  const [usernameStatus, setUsernameStatus] = useState<UsernameChangeStatus>({
    used: 0,
    remaining: MAX_USERNAME_CHANGES,
    max: MAX_USERNAME_CHANGES,
    canChange: true,
  });
  const [usernameEditorOpen, setUsernameEditorOpen] = useState(false);
  const [socials, setSocials] = useState<SocialLink[]>([]);
  const [ticketsOpen, setTicketsOpen] = useState(false);
  const [passOpen, setPassOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [gender, setGenderState] = useState<Gender | null>(null);
  const [continueItems, setContinueItems] = useState<ContinueItem[]>([]);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      (async () => {
        const catalog = await fetchTitles().catch(
          async () => (await loadTitlesCache()) ?? ([] as Title[])
        );
        const [
          nextBalance,
          nextAvatar,
          nextName,
          nextStatus,
          nextUsername,
          nextUsernameStatus,
          nextSocials,
          nextGender,
          nextContinue,
        ] = await Promise.all([
          getTicketBalance(),
          getAvatarUri(),
          getDisplayName(),
          getNameChangeStatus(),
          getUsername(),
          getUsernameChangeStatus(),
          fetchSocialLinks().catch(() => [] as SocialLink[]),
          getGenderOrNull(),
          getContinueItems(
            new Map(catalog.map((t) => [t.id, t])),
            8
          ),
        ]);
        if (!alive) return;
        setBalance(nextBalance);
        setAvatarUri(nextAvatar);
        setDisplayNameState(nextName);
        setNameStatus(nextStatus);
        setUsernameState(nextUsername);
        setUsernameStatus(nextUsernameStatus);
        setSocials(nextSocials);
        setGenderState(nextGender);
        setContinueItems(nextContinue);
      })();
      return () => {
        alive = false;
      };
    }, [])
  );

  const openGenderPicker = useCallback(() => {
    const apply = (value: Gender) => {
      void (async () => {
        await setGender(value);
        setGenderState(value);
      })();
    };

    if (Platform.OS === "ios") {
      const options = [...GENDER_OPTIONS.map((o) => o.label), "Cancel"];
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options,
          cancelButtonIndex: options.length - 1,
          title: "Gender",
          message: "Saved only on this device. Used for splash quotes.",
        },
        (index) => {
          if (index >= 0 && index < GENDER_OPTIONS.length) {
            apply(GENDER_OPTIONS[index]!.value);
          }
        }
      );
      return;
    }

    Alert.alert(
      "Gender",
      "Saved only on this device. Used for splash quotes.",
      [
        ...GENDER_OPTIONS.map((opt) => ({
          text: opt.label,
          onPress: () => apply(opt.value),
        })),
        { text: "Cancel", style: "cancel" as const },
      ]
    );
  }, []);

  const onAvatarPress = useCallback(() => {
    const chooseLibrary = async () => {
      const uri = await pickAvatarFromLibrary();
      if (uri) setAvatarUri(uri);
    };
    const takePhoto = async () => {
      const uri = await pickAvatarFromCamera();
      if (uri) setAvatarUri(uri);
    };
    const remove = async () => {
      await clearAvatar();
      setAvatarUri(null);
    };

    if (Platform.OS === "ios") {
      const options = avatarUri
        ? ["Choose from library", "Take photo", "Remove photo", "Cancel"]
        : ["Choose from library", "Take photo", "Cancel"];
      const cancelButtonIndex = options.length - 1;
      const destructiveButtonIndex = avatarUri ? 2 : undefined;
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options,
          cancelButtonIndex,
          destructiveButtonIndex,
          title: "Profile picture",
          message: "Saved only on this device. Other viewers never see it.",
        },
        (index) => {
          if (index === 0) void chooseLibrary();
          else if (index === 1) void takePhoto();
          else if (avatarUri && index === 2) void remove();
        }
      );
      return;
    }

    const buttons: {
      text: string;
      style?: "cancel" | "destructive";
      onPress?: () => void;
    }[] = [
      { text: "Choose from library", onPress: () => void chooseLibrary() },
      { text: "Take photo", onPress: () => void takePhoto() },
    ];
    if (avatarUri) {
      buttons.push({
        text: "Remove photo",
        style: "destructive",
        onPress: () => void remove(),
      });
    }
    buttons.push({ text: "Cancel", style: "cancel" });
    Alert.alert(
      "Profile picture",
      "Saved only on this device. Other viewers never see it.",
      buttons
    );
  }, [avatarUri]);

  const openNameEditor = useCallback(() => {
    if (!nameStatus.canChange) {
      Alert.alert(
        "Name change limit reached",
        `You've used all ${MAX_DISPLAY_NAME_CHANGES} display name changes. Limits keep names stable so support can help you without mix-ups.`
      );
      return;
    }
    setNameDraft(displayName);
    setNameEditorOpen(true);
  }, [displayName, nameStatus.canChange]);

  const saveDisplayName = useCallback(() => {
    const draft = nameDraft;
    Alert.alert(
      "Confirm name change",
      `You can change your display name only ${MAX_DISPLAY_NAME_CHANGES} times total.\n\nChanges left after this save: ${Math.max(0, nameStatus.remaining - 1)} of ${MAX_DISPLAY_NAME_CHANGES}.\n\nFrequent renames make it harder for customer service to find your account and resolve issues. Choose carefully.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Change name",
          style: "destructive",
          onPress: () => {
            void (async () => {
              const result = await setDisplayName(draft);
              setNameStatus(result.status);
              if (result.ok) {
                setDisplayNameState(result.name);
                setNameEditorOpen(false);
                return;
              }
              if (result.reason === "unchanged") {
                setNameEditorOpen(false);
                return;
              }
              Alert.alert(
                "Name change limit reached",
                `You've used all ${MAX_DISPLAY_NAME_CHANGES} display name changes.`
              );
            })();
          },
        },
      ]
    );
  }, [nameDraft, nameStatus.remaining]);

  const openUsernameEditor = useCallback(() => {
    if (!usernameStatus.canChange) {
      Alert.alert(
        "Username change limit reached",
        `You've used all ${MAX_USERNAME_CHANGES} username changes. Limits keep handles stable so support can help you without mix-ups.`
      );
      return;
    }
    setUsernameDraft(username);
    setUsernameEditorOpen(true);
  }, [username, usernameStatus.canChange]);

  const saveUsername = useCallback(() => {
    if (!isValidUsernameDraft(usernameDraft)) {
      Alert.alert(
        "Invalid username",
        `Use ${USERNAME_MIN}–${USERNAME_MAX} characters: letters, numbers, and underscores only.`
      );
      return;
    }
    Alert.alert(
      "Confirm username change",
      `You can change your username only ${MAX_USERNAME_CHANGES} times total.\n\nChanges left after this save: ${Math.max(0, usernameStatus.remaining - 1)} of ${MAX_USERNAME_CHANGES}.\n\nChoose carefully — renames make support harder later.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Change username",
          style: "destructive",
          onPress: () => {
            void (async () => {
              const result = await setUsername(usernameDraft);
              setUsernameStatus(result.status);
              if (result.ok) {
                setUsernameState(result.username);
                setUsernameEditorOpen(false);
                return;
              }
              if (result.reason === "unchanged") {
                setUsernameEditorOpen(false);
                return;
              }
              if (result.reason === "invalid") {
                Alert.alert(
                  "Invalid username",
                  `Use ${USERNAME_MIN}–${USERNAME_MAX} characters: letters, numbers, and underscores only.`
                );
                return;
              }
              Alert.alert(
                "Username change limit reached",
                `You've used all ${MAX_USERNAME_CHANGES} username changes.`
              );
            })();
          },
        },
      ]
    );
  }, [usernameDraft, usernameStatus.remaining]);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <ScreenHeader
        title="Me"
        subtitle="Your Pass, Tickets, and account shortcuts."
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <ProfileAvatar uri={avatarUri} onPress={onAvatarPress} />
          <View style={styles.heroCopy}>
            <Pressable
              onPress={openNameEditor}
              accessibilityRole="button"
              accessibilityLabel={
                nameStatus.canChange
                  ? "Edit display name"
                  : "Display name change limit reached"
              }
              hitSlop={8}
            >
              <View style={styles.nameRow}>
                <Text style={styles.heroTitle} numberOfLines={1}>
                  {displayName}
                </Text>
                {nameStatus.canChange ? (
                  <Ionicons name="pencil" size={14} color={colors.muted} />
                ) : null}
              </View>
            </Pressable>
            <Text style={styles.heroSub}>Ticket balance · {balance}</Text>
            <Pressable
              onPress={openUsernameEditor}
              accessibilityRole="button"
              accessibilityLabel={
                usernameStatus.canChange
                  ? "Edit username"
                  : "Username change limit reached"
              }
              hitSlop={8}
            >
              <View style={styles.nameRow}>
                <Text style={styles.heroHandle} numberOfLines={1}>
                  {formatUsername(username)}
                </Text>
                {usernameStatus.canChange ? (
                  <Ionicons name="pencil" size={12} color={colors.muted} />
                ) : null}
              </View>
            </Pressable>
            <Pressable
              onPress={openGenderPicker}
              accessibilityRole="button"
              accessibilityLabel="Edit gender"
              hitSlop={8}
              style={{ marginTop: 4 }}
            >
              <View style={styles.nameRow}>
                <Text style={styles.heroSub} numberOfLines={1}>
                  Gender · {genderLabel(gender)}
                </Text>
                <Ionicons name="pencil" size={12} color={colors.muted} />
              </View>
            </Pressable>
          </View>
        </View>

        {continueItems.length > 0 ? (
          <>
            <Text style={styles.section}>Continue · long-press to remove</Text>
            <ContinueWatchingRow
              items={continueItems}
              onPressItem={(item) => router.push(resumeHref(item.resume))}
              onRemoveItem={(item) => {
                void clearContinueItem(item.titleId).then(() => {
                  setContinueItems((prev) =>
                    prev.filter((c) => c.titleId !== item.titleId)
                  );
                });
              }}
            />
          </>
        ) : null}

        <Text style={styles.section}>Box Office</Text>
        <TicketCard
          kind="tickets"
          title="Tickets"
          subtitle={`${balance} on hand · buy packs`}
          stub="BUY"
          wide
          onPress={() => setTicketsOpen(true)}
        />
        <TicketCard
          kind="studio_pass"
          title="Studio Pass"
          subtitle="Fan · Crew · VIP"
          stub="PASS"
          wide
          onPress={() => setPassOpen(true)}
        />
        <TicketCard
          kind="shop"
          title="Shop"
          subtitle="New & Trending"
          stub="SHOP"
          wide
          onPress={() => setShopOpen(true)}
        />

        <Text style={styles.section}>Help</Text>
        <Pressable
          style={styles.linkRow}
          onPress={() => router.push("/dev-updates")}
          accessibilityRole="button"
          accessibilityLabel="Dev Updates"
        >
          <View style={styles.linkCopy}>
            <Text style={styles.linkTitle}>Dev Updates</Text>
            <Text style={styles.linkSub}>Bugs tracker & studio notes</Text>
          </View>
          <Ionicons name="construct-outline" size={18} color={colors.muted} />
        </Pressable>

        <Text style={styles.section}>Legal</Text>
        {LEGAL_DOC_LIST.map((doc) => (
          <Pressable
            key={doc.id}
            style={styles.linkRow}
            onPress={() => router.push(`/legal/${doc.id}`)}
            accessibilityRole="link"
          >
            <Text style={styles.linkTitle}>{doc.title}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </Pressable>
        ))}

        {socials.length > 0 ? (
          <>
            <Text style={styles.section}>Follow Us</Text>
            <SocialLinksGrid links={socials} logosRow />
          </>
        ) : null}
      </ScrollView>

      <TicketPacksSheet
        visible={ticketsOpen}
        onClose={() => setTicketsOpen(false)}
      />
      <StudioPassSheet visible={passOpen} onClose={() => setPassOpen(false)} />
      <ShopSheet visible={shopOpen} onClose={() => setShopOpen(false)} />

      <Modal
        visible={nameEditorOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setNameEditorOpen(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setNameEditorOpen(false)}
        >
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            <Text style={styles.modalTitle}>Display name</Text>
            <Text style={styles.modalHint}>
              Saved only on this device. Other viewers never see it.
            </Text>
            <Text style={styles.modalWarning}>
              Warning: you may change your display name only{" "}
              {MAX_DISPLAY_NAME_CHANGES} times. You have {nameStatus.remaining}{" "}
              change{nameStatus.remaining === 1 ? "" : "s"} left. Frequent
              renames create confusion for customer service and make it harder
              to help you — choose carefully.
            </Text>
            <TextInput
              value={nameDraft}
              onChangeText={setNameDraft}
              placeholder={DEFAULT_DISPLAY_NAME}
              placeholderTextColor={colors.muted}
              maxLength={32}
              autoFocus
              returnKeyType="done"
              onSubmitEditing={saveDisplayName}
              style={styles.nameInput}
            />
            <View style={styles.modalActions}>
              <Pressable
                onPress={() => setNameEditorOpen(false)}
                style={styles.modalBtnGhost}
              >
                <Text style={styles.modalBtnGhostText}>Cancel</Text>
              </Pressable>
              <Pressable onPress={saveDisplayName} style={styles.modalBtn}>
                <Text style={styles.modalBtnText}>Save</Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      <Modal
        visible={usernameEditorOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setUsernameEditorOpen(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setUsernameEditorOpen(false)}
        >
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            <Text style={styles.modalTitle}>Username</Text>
            <Text style={styles.modalHint}>
              Saved only on this device. {usernameStatus.remaining} of{" "}
              {MAX_USERNAME_CHANGES} changes left.
            </Text>
            <View style={styles.handleInputRow}>
              <Text style={styles.handleAt}>@</Text>
              <TextInput
                value={usernameDraft}
                onChangeText={(text) =>
                  setUsernameDraft(
                    text
                      .replace(/^@+/, "")
                      .toLowerCase()
                      .replace(/[^a-z0-9_]/g, "")
                      .slice(0, USERNAME_MAX)
                  )
                }
                placeholder={DEFAULT_USERNAME}
                placeholderTextColor={colors.muted}
                autoCapitalize="none"
                autoCorrect={false}
                maxLength={USERNAME_MAX}
                autoFocus
                returnKeyType="done"
                onSubmitEditing={saveUsername}
                style={styles.handleInput}
              />
            </View>
            <View style={styles.modalActions}>
              <Pressable
                onPress={() => setUsernameEditorOpen(false)}
                style={styles.modalBtnGhost}
              >
                <Text style={styles.modalBtnGhostText}>Cancel</Text>
              </Pressable>
              <Pressable onPress={saveUsername} style={styles.modalBtn}>
                <Text style={styles.modalBtnText}>Save</Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

function makeStyles(colors: ReturnType<typeof useTheme>["colors"]) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 16 },
    content: { gap: 10, paddingBottom: 120 },
    hero: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      backgroundColor: colors.surface,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.line,
      padding: 14,
      marginBottom: 6,
    },
    heroCopy: { flex: 1, gap: 2 },
    nameRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      maxWidth: "100%",
    },
    heroTitle: {
      color: colors.text,
      fontSize: 17,
      fontWeight: "800",
      flexShrink: 1,
    },
    heroSub: { color: colors.muted, fontSize: 13 },
    heroHandle: {
      color: colors.accent,
      fontSize: 13,
      fontWeight: "700",
      flexShrink: 1,
    },
    handleInputRow: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 12,
      backgroundColor: colors.bg,
      paddingLeft: 12,
    },
    handleAt: {
      color: colors.muted,
      fontSize: 16,
      fontWeight: "700",
      marginRight: 2,
    },
    handleInput: {
      flex: 1,
      paddingHorizontal: 4,
      paddingVertical: Platform.OS === "ios" ? 12 : 8,
      color: colors.text,
      fontSize: 16,
      fontWeight: "600",
    },
    modalBackdrop: {
      flex: 1,
      backgroundColor: colors.overlay,
      justifyContent: "center",
      padding: 24,
    },
    modalCard: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.line,
      padding: 16,
      gap: 10,
    },
    modalTitle: { color: colors.text, fontSize: 17, fontWeight: "800" },
    modalHint: { color: colors.muted, fontSize: 13, lineHeight: 18 },
    modalWarning: {
      color: colors.danger,
      fontSize: 13,
      fontWeight: "600",
      lineHeight: 18,
    },
    nameInput: {
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: Platform.OS === "ios" ? 12 : 8,
      color: colors.text,
      fontSize: 16,
      fontWeight: "600",
      backgroundColor: colors.bg,
    },
    modalActions: {
      flexDirection: "row",
      justifyContent: "flex-end",
      gap: 10,
      marginTop: 4,
    },
    modalBtnGhost: { paddingHorizontal: 12, paddingVertical: 10 },
    modalBtnGhostText: { color: colors.muted, fontWeight: "700", fontSize: 15 },
    modalBtn: {
      backgroundColor: colors.accent,
      borderRadius: 10,
      paddingHorizontal: 16,
      paddingVertical: 10,
    },
    modalBtnText: { color: colors.onAccent, fontWeight: "800", fontSize: 15 },
    section: {
      color: colors.muted,
      fontSize: 12,
      fontWeight: "700",
      letterSpacing: 0.5,
      textTransform: "uppercase",
      marginTop: 10,
      marginBottom: 2,
    },
    linkRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: colors.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.line,
      paddingHorizontal: 14,
      paddingVertical: 14,
      gap: 10,
    },
    linkCopy: { flex: 1, gap: 2 },
    linkTitle: { color: colors.text, fontSize: 15, fontWeight: "600" },
    linkSub: { color: colors.muted, fontSize: 12 },
  });
}
