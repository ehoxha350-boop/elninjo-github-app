import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { createPost, deletePost, updatePost } from "../api";
import { colors, fonts } from "../theme";
import { Button, ErrorNote, Field } from "../ui";

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

export default function EditorScreen({ post, token, onClose, onSaved }) {
  const editing = Boolean(post);
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(editing);
  const [title, setTitle] = useState(post?.title ?? "");
  const [body, setBody] = useState(post?.body ?? "");
  const [status, setStatus] = useState(
    post?.status === "published" ? "published" : "draft"
  );
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const changeTitle = (value) => {
    setTitle(value);
    if (!slugTouched && !editing) setSlug(slugify(value));
  };

  const save = async () => {
    setError(null);
    if (!title.trim() || !body.trim() || (!editing && !slug.trim())) {
      setError("Title, body and slug are required.");
      return;
    }
    setBusy(true);
    try {
      if (editing) {
        await updatePost(post.slug, { title: title.trim(), body, status }, token);
      } else {
        await createPost(
          { slug: slug.trim(), title: title.trim(), body, status },
          token
        );
      }
      onSaved();
    } catch (err) {
      setError(err.status === 401 ? "The admin token was rejected." : err.message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!confirmingDelete) {
      setConfirmingDelete(true);
      return;
    }
    setBusy(true);
    try {
      await deletePost(post.slug, token);
      onSaved();
    } catch (err) {
      setError(err.message);
      setConfirmingDelete(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.topbar}>
        <Button label="Cancel" tone="ghost" onPress={onClose} testID="editor-cancel" />
        <Text style={styles.topTitle}>{editing ? "Edit post" : "New post"}</Text>
        <Button
          label={busy ? "Saving…" : "Save"}
          onPress={save}
          disabled={busy}
          testID="save-post"
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <ErrorNote message={error} />

        {editing ? (
          <View style={styles.slugNote}>
            <Text style={styles.slugLabel}>Slug</Text>
            <Text style={styles.slugValue}>{post.slug}</Text>
          </View>
        ) : (
          <Field
            label="Slug"
            testID="slug-input"
            value={slug}
            onChangeText={(value) => {
              setSlug(value);
              setSlugTouched(true);
            }}
            placeholder="my-first-post"
            autoCapitalize="none"
            autoCorrect={false}
          />
        )}

        <Field
          label="Title"
          testID="title-input"
          value={title}
          onChangeText={changeTitle}
          placeholder="A headline worth reading"
        />

        <Field
          label="Body"
          testID="body-input"
          value={body}
          onChangeText={setBody}
          placeholder="Write the post…"
          multiline
        />

        <View style={styles.statusBlock}>
          <Text style={styles.statusLabel}>Status</Text>
          <View style={styles.segments}>
            {[
              { id: "draft", label: "Draft" },
              { id: "published", label: "Published" },
            ].map((option) => {
              const active = status === option.id;
              return (
                <Pressable
                  key={option.id}
                  testID={`status-${option.id}`}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => setStatus(option.id)}
                  style={[styles.segment, active && styles.segmentActive]}
                >
                  <Text
                    style={[styles.segmentLabel, active && styles.segmentLabelActive]}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {editing ? (
          <View style={styles.deleteBlock}>
            <Button
              label={confirmingDelete ? "Tap again to delete" : "Delete post"}
              tone="danger"
              onPress={remove}
              disabled={busy}
              testID="delete-post"
            />
          </View>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  topbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingTop: 14,
    paddingBottom: 6,
  },
  topTitle: {
    fontFamily: fonts.sans,
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0.4,
    color: colors.muted,
  },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 48 },
  slugNote: { marginBottom: 18 },
  slugLabel: {
    fontFamily: fonts.sans,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.1,
    textTransform: "uppercase",
    color: colors.muted,
    marginBottom: 8,
  },
  slugValue: {
    fontFamily: fonts.sans,
    fontSize: 15,
    color: colors.ink,
    backgroundColor: colors.accentSoft,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignSelf: "flex-start",
  },
  statusBlock: { marginBottom: 24 },
  statusLabel: {
    fontFamily: fonts.sans,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.1,
    textTransform: "uppercase",
    color: colors.muted,
    marginBottom: 8,
  },
  segments: {
    flexDirection: "row",
    gap: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 999,
    padding: 4,
  },
  segment: { flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: 999 },
  segmentActive: { backgroundColor: colors.ink },
  segmentLabel: {
    fontFamily: fonts.sans,
    fontSize: 14,
    fontWeight: "600",
    color: colors.muted,
  },
  segmentLabelActive: { color: colors.paper },
  deleteBlock: {
    marginTop: 8,
    borderTopWidth: 1,
    borderColor: colors.line,
    paddingTop: 22,
    alignItems: "flex-start",
  },
});
