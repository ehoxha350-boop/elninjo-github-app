import React, { useCallback, useEffect, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";

import TabBar from "./src/components/TabBar";
import AccountScreen from "./src/screens/AccountScreen";
import EditorScreen from "./src/screens/EditorScreen";
import FeedScreen from "./src/screens/FeedScreen";
import ManageScreen from "./src/screens/ManageScreen";
import PostScreen from "./src/screens/PostScreen";
import { readGithubAuthResult, startGithubSignIn } from "./src/githubAuth";
import { colors } from "./src/theme";

const isWeb = Platform.OS === "web";

export default function App() {
  const [route, setRoute] = useState({ name: "feed" });
  const [token, setToken] = useState(null);
  const [version, setVersion] = useState(0);
  const [githubUser, setGithubUser] = useState(null);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    const result = readGithubAuthResult();
    if (!result) return;
    if (result.user) {
      setGithubUser(result.user);
      setAuthError(null);
    } else {
      setAuthError(result.error);
    }
    setRoute({ name: "account" });
  }, []);

  const refresh = useCallback(() => setVersion((value) => value + 1), []);
  const showTabs =
    route.name === "feed" || route.name === "manage" || route.name === "account";

  let screen = null;
  if (route.name === "feed") {
    screen = (
      <FeedScreen
        version={version}
        onOpenPost={(post) => setRoute({ name: "post", post })}
      />
    );
  } else if (route.name === "manage") {
    screen = (
      <ManageScreen
        version={version}
        token={token}
        onUnlock={setToken}
        onLock={() => setToken(null)}
        onNewPost={() => setRoute({ name: "editor", post: null })}
        onEditPost={(post) => setRoute({ name: "editor", post })}
      />
    );
  } else if (route.name === "account") {
    screen = (
      <AccountScreen
        user={githubUser}
        error={authError}
        onSignIn={() => {
          setAuthError(null);
          startGithubSignIn();
        }}
        onSignOut={() => setGithubUser(null)}
      />
    );
  } else if (route.name === "post") {
    screen = (
      <PostScreen
        post={route.post}
        token={token}
        onBack={() => setRoute({ name: "feed" })}
        onEdit={() => setRoute({ name: "editor", post: route.post })}
      />
    );
  } else if (route.name === "editor") {
    screen = (
      <EditorScreen
        post={route.post}
        token={token}
        onClose={() => setRoute({ name: "manage" })}
        onSaved={() => {
          refresh();
          setRoute({ name: "manage" });
        }}
      />
    );
  }

  return (
    <View style={[styles.root, isWeb && styles.rootWeb]}>
      <StatusBar style="dark" />
      <View style={[styles.phone, isWeb && styles.phoneWeb]}>
        {screen}
        {showTabs ? (
          <TabBar active={route.name} onChange={(name) => setRoute({ name })} />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  rootWeb: { alignItems: "center", backgroundColor: "#EAE3D6" },
  phone: { flex: 1, width: "100%", backgroundColor: colors.paper },
  phoneWeb: {
    maxWidth: 460,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.line,
  },
});
