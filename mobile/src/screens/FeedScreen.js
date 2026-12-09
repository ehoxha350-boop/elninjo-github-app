import React, { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { listPublishedPosts } from "../api";
import PostCard from "../components/PostCard";
import { colors, fonts } from "../theme";
import { Button } from "../ui";

export default function FeedScreen({ version, onOpenPost }) {
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      setError(null);
      setPosts(await listPublishedPosts());
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, version]);

  const refresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.brand}>elninjo</Text>
        <Text style={styles.tagline}>Notes &amp; updates</Text>
      </View>

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <Button label="Try again" tone="ghost" onPress={load} testID="feed-retry" />
        </View>
      ) : null}

      <FlatList
        data={posts ?? []}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <PostCard post={item} onPress={() => onOpenPost(item)} />
        )}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.accent}
          />
        }
        ListEmptyComponent={
          posts === null ? (
            <Text style={styles.placeholder}>Loading posts…</Text>
          ) : (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>Nothing published yet</Text>
              <Text style={styles.emptyBody}>
                Posts you publish will show up here.
              </Text>
            </View>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 14,
  },
  brand: {
    fontFamily: fonts.serif,
    fontSize: 38,
    lineHeight: 42,
    color: colors.ink,
    letterSpacing: -0.5,
  },
  tagline: {
    fontFamily: fonts.sans,
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1.4,
    textTransform: "uppercase",
    color: colors.faint,
    marginTop: 4,
  },
  list: { paddingHorizontal: 18, paddingBottom: 24, flexGrow: 1 },
  placeholder: {
    fontFamily: fonts.sans,
    fontSize: 15,
    color: colors.muted,
    textAlign: "center",
    marginTop: 40,
  },
  empty: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.line,
    borderRadius: 18,
    padding: 26,
    alignItems: "center",
    marginTop: 12,
  },
  emptyTitle: {
    fontFamily: fonts.serif,
    fontSize: 20,
    color: colors.ink,
    marginBottom: 6,
  },
  emptyBody: {
    fontFamily: fonts.sans,
    fontSize: 14,
    color: colors.muted,
    textAlign: "center",
  },
  errorBox: {
    marginHorizontal: 18,
    marginBottom: 14,
    backgroundColor: colors.dangerSoft,
    borderRadius: 14,
    padding: 14,
    gap: 6,
  },
  errorText: {
    fontFamily: fonts.sans,
    fontSize: 14,
    color: colors.danger,
    lineHeight: 20,
  },
});
