import React from "react";
import { Image, Platform, ScrollView, StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "../theme";
import { Button, ErrorNote } from "../ui";

export default function AccountScreen({ user, error, onSignIn, onSignOut }) {
  const isWeb = Platform.OS === "web";

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>Account</Text>
      <Text style={styles.subtitle}>Sign in with GitHub to connect the GitHub App.</Text>

      {user ? (
        <View style={styles.card}>
          {user.avatar_url ? (
            <Image source={{ uri: user.avatar_url }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarFallback}>
              <Text style={styles.avatarInitial}>
                {(user.login || "?").slice(0, 1).toUpperCase()}
              </Text>
            </View>
          )}
          <Text style={styles.name}>{user.name || user.login}</Text>
          <Text style={styles.login}>@{user.login}</Text>
          <View style={styles.action}>
            <Button
              label="Sign out"
              tone="ghost"
              onPress={onSignOut}
              testID="github-sign-out"
            />
          </View>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Not signed in</Text>
          <Text style={styles.cardBody}>
            GitHub asks for read-only access to your public profile. The access
            token stays on the server.
          </Text>
          <ErrorNote message={error} />
          <Button
            label="Sign in with GitHub"
            onPress={onSignIn}
            disabled={!isWeb}
            testID="github-sign-in"
          />
          {isWeb ? null : (
            <Text style={styles.note}>
              GitHub sign-in is available in the web build of this app.
            </Text>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 22, paddingTop: 22, paddingBottom: 40 },
  title: {
    fontFamily: fonts.serif,
    fontSize: 34,
    lineHeight: 38,
    color: colors.ink,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontFamily: fonts.sans,
    fontSize: 14,
    color: colors.muted,
    marginTop: 4,
    marginBottom: 18,
    lineHeight: 20,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 18,
    padding: 22,
  },
  cardTitle: {
    fontFamily: fonts.serif,
    fontSize: 20,
    color: colors.ink,
    marginBottom: 8,
  },
  cardBody: {
    fontFamily: fonts.sans,
    fontSize: 14,
    lineHeight: 21,
    color: colors.muted,
    marginBottom: 18,
  },
  action: { alignItems: "flex-start", marginTop: 6 },
  avatar: { width: 64, height: 64, borderRadius: 32, marginBottom: 14 },
  avatarFallback: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  avatarInitial: {
    fontFamily: fonts.serif,
    fontSize: 26,
    color: colors.accent,
  },
  name: {
    fontFamily: fonts.serif,
    fontSize: 22,
    color: colors.ink,
  },
  login: {
    fontFamily: fonts.sans,
    fontSize: 14,
    color: colors.muted,
    marginTop: 2,
  },
  note: {
    fontFamily: fonts.sans,
    fontSize: 12,
    color: colors.faint,
    marginTop: 14,
    textAlign: "center",
  },
});
