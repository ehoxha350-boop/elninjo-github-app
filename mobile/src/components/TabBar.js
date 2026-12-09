import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "../theme";

const TABS = [
  { id: "feed", label: "Feed" },
  { id: "manage", label: "Manage" },
  { id: "account", label: "Account" },
];

export default function TabBar({ active, onChange }) {
  return (
    <View style={styles.bar}>
      {TABS.map((tab) => {
        const isActive = active === tab.id;
        return (
          <Pressable
            key={tab.id}
            testID={`tab-${tab.id}`}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            onPress={() => onChange(tab.id)}
            style={[styles.tab, isActive && styles.tabActive]}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 18,
    borderTopWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  tab: { flex: 1, alignItems: "center", paddingVertical: 11, borderRadius: 999 },
  tabActive: { backgroundColor: colors.ink },
  label: {
    fontFamily: fonts.sans,
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.2,
    color: colors.muted,
  },
  labelActive: { color: colors.paper },
});
