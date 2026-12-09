import React from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { colors, fonts } from "./theme";

export function Button({ label, onPress, tone = "accent", disabled = false, testID }) {
  const palette =
    tone === "accent"
      ? { bg: colors.accent, fg: "#FFF8F2", border: colors.accent }
      : tone === "danger"
      ? { bg: colors.dangerSoft, fg: colors.danger, border: "transparent" }
      : { bg: "transparent", fg: colors.ink, border: "transparent" };

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: palette.bg,
          borderColor: palette.border,
          opacity: disabled ? 0.4 : pressed ? 0.8 : 1,
        },
      ]}
    >
      <Text style={[styles.buttonLabel, { color: palette.fg }]}>{label}</Text>
    </Pressable>
  );
}

export function Field({ label, multiline, style, ...inputProps }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.faint}
        multiline={multiline}
        style={[styles.input, multiline && styles.inputMultiline, style]}
        {...inputProps}
      />
    </View>
  );
}

export function StatusBadge({ status }) {
  const live = status === "published";
  return (
    <View style={[styles.badge, { backgroundColor: live ? colors.liveBg : colors.draftBg }]}>
      <Text style={[styles.badgeLabel, { color: live ? colors.liveInk : colors.draftInk }]}>
        {live ? "LIVE" : "DRAFT"}
      </Text>
    </View>
  );
}

export function ErrorNote({ message }) {
  if (!message) return null;
  return (
    <View style={styles.errorNote}>
      <Text style={styles.errorText}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 1,
  },
  buttonLabel: {
    fontFamily: fonts.sans,
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  field: { marginBottom: 18 },
  fieldLabel: {
    fontFamily: fonts.sans,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.1,
    textTransform: "uppercase",
    color: colors.muted,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontFamily: fonts.sans,
    fontSize: 16,
    color: colors.ink,
  },
  inputMultiline: {
    minHeight: 200,
    textAlignVertical: "top",
    lineHeight: 24,
    paddingTop: 14,
  },
  badge: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: "flex-start",
  },
  badgeLabel: {
    fontFamily: fonts.sans,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  errorNote: {
    backgroundColor: colors.dangerSoft,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 16,
  },
  errorText: {
    fontFamily: fonts.sans,
    fontSize: 14,
    color: colors.danger,
    lineHeight: 20,
  },
});
