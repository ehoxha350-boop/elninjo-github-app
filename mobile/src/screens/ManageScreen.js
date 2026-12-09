import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import { formatDate, listAllPosts } from "../api";
import { colors, fonts } from "../theme";
import { Button, ErrorNote, Field, StatusBadge } from "../ui";

export default function ManageScreen({
  token,
  version,
  onUnlock,
  onLock,
  onNewPost,
  onEditPost,
}) {
  if (!token) return <UnlockPanel onUnlock={onUnlock} />;
  return (
    <PostManager
      token={token}
      version={version}
      onLock={onLock}
      onNewPost={onNewPost}
      onEditPost={onEditPost}
    />
  );
}

function UnlockPanel({ onUnlock }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const unlock = async () => {
    const trimmed = value.trim();
    if (!trimmed) {
      setError("Enter the admin token to manage posts.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await listAllPosts(trimmed);
      onUnlock(trimmed);
    } catch (err) {
      setError(err.status === 401 ? "That token was rejected." : err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Manage</Text>
        <Text style={styles.subtitle}>Write, edit and publish posts.</Text>
      </View>
      <View style={styles.panel}>
        <Field
          label="Admin token"
          testID="token-input"
          value={value}
          onChangeText={setValue}
          placeholder="Bearer token"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          onSubmitEditing={unlock}
        />
        <ErrorNote message={error} />
        <Button
          label={busy ? "Checking…" : "Unlock"}
          onPress={unlock}
          disabled={busy}
          testID="unlock"
        />
        <Text style={styles.hint}>Dev default: dev-admin-token</Text>
      </View>
    </View>
  );
}

function PostManager({ token, version, onLock, onNewPost, onEditPost }) {
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      setPosts(await listAllPosts(token));
    } catch (err) {
      setError(err.message);
    }
  }, [token]);

  useEffect(() => {
    load();
  }, [load, version]);

  return (
    <View style={styles.screen}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Manage</Text>
          <Text style={styles.subtitle}>
            {posts
              ? `${posts.length} post${posts.length === 1 ? "" : "s"}`
              : "Loading…"}
          </Text>
        </View>
        <Button label="Sign out" tone="ghost" onPress={onLock} testID="sign-out" />
      </View>

      <View style={styles.actions}>
        <Button label="+ New post" onPress={onNewPost} testID="new-post" />
      </View>

      <ErrorNote message={error} />

      <FlatList
        data={posts ?? []}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            testID={`manage-post-${item.slug}`}
            accessibilityRole="button"
            onPress={() => onEditPost(item)}
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
          >
            <View style={styles.rowMain}>
              <Text style={styles.rowTitle} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.rowMeta}>
                {formatDate(item.created_at)} · {item.slug}
              </Text>
            </View>
            <StatusBadge status={item.status} />
          </Pressable>
        )}
        ListEmptyComponent={
          posts === null ? null : (
            <Text style={styles.placeholder}>
              No posts yet — write the first one.
            </Text>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { paddingHorizontal: 22, paddingTop: 22, paddingBottom: 10 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 4,
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 34,
    lineHeight: 38,
    color: colors.ink,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontFamily: fonts.sans,
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  panel: {
    marginHorizontal: 18,
    marginTop: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 18,
    padding: 20,
  },
  hint: {
    fontFamily: fonts.sans,
    fontSize: 12,
    color: colors.faint,
    textAlign: "center",
    marginTop: 14,
  },
  actions: { paddingHorizontal: 18, paddingTop: 16, paddingBottom: 12, alignItems: "flex-start" },
  list: { paddingHorizontal: 18, paddingBottom: 24, flexGrow: 1 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 10,
  },
  rowPressed: { borderColor: colors.accent },
  rowMain: { flex: 1 },
  rowTitle: {
    fontFamily: fonts.serif,
    fontSize: 18,
    color: colors.ink,
    marginBottom: 3,
  },
  rowMeta: {
    fontFamily: fonts.sans,
    fontSize: 12,
    color: colors.faint,
  },
  placeholder: {
    fontFamily: fonts.sans,
    fontSize: 15,
    color: colors.muted,
    textAlign: "center",
    marginTop: 40,
  },
});
