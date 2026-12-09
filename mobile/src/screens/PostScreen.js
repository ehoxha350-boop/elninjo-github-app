import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { formatDate } from "../api";
import { colors, fonts } from "../theme";
import { Button } from "../ui";

export default function PostScreen({ post, token, onBack, onEdit }) {
  const paragraphs = post.body.split(/\n{2,}/).filter((part) => part.trim());

  return (
    <View style={styles.screen}>
      <View style={styles.topbar}>
        <Button label="← Back" tone="ghost" onPress={onBack} testID="post-back" />
        {token ? (
          <Button label="Edit" tone="ghost" onPress={onEdit} testID="post-edit" />
        ) : null}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.meta}>{formatDate(post.created_at)}</Text>
        <Text style={styles.title}>{post.title}</Text>
        <View style={styles.rule} />
        {paragraphs.map((paragraph, index) => (
          <Text key={index} style={styles.body}>
            {paragraph.trim()}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  topbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingTop: 14,
  },
  content: { paddingHorizontal: 24, paddingTop: 10, paddingBottom: 48 },
  meta: {
    fontFamily: fonts.sans,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.3,
    textTransform: "uppercase",
    color: colors.faint,
    marginBottom: 12,
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 32,
    lineHeight: 39,
    color: colors.ink,
    letterSpacing: -0.3,
  },
  rule: {
    height: 1,
    backgroundColor: colors.line,
    marginTop: 20,
    marginBottom: 20,
  },
  body: {
    fontFamily: fonts.sans,
    fontSize: 17,
    lineHeight: 28,
    color: "#33312C",
    marginBottom: 18,
  },
});
