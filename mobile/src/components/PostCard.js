import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { formatDate } from "../api";
import { colors, fonts } from "../theme";

export default function PostCard({ post, onPress }) {
  return (
    <Pressable
      testID={`post-${post.slug}`}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Text style={styles.date}>{formatDate(post.created_at)}</Text>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.excerpt} numberOfLines={2}>
        {post.body}
      </Text>
      <Text style={styles.more}>Read post →</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 18,
    padding: 20,
    marginBottom: 14,
  },
  cardPressed: { borderColor: colors.accent },
  date: {
    fontFamily: fonts.sans,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: colors.faint,
    marginBottom: 10,
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 23,
    lineHeight: 29,
    color: colors.ink,
    marginBottom: 8,
  },
  excerpt: {
    fontFamily: fonts.sans,
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
    marginBottom: 14,
  },
  more: {
    fontFamily: fonts.sans,
    fontSize: 13,
    fontWeight: "700",
    color: colors.accent,
  },
});
