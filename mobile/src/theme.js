import { Platform } from "react-native";

export const colors = {
  paper: "#F6F1E8",
  surface: "#FFFDF8",
  ink: "#1B1A17",
  muted: "#78736A",
  faint: "#A7A094",
  line: "#E5DCCD",
  accent: "#B4451F",
  accentSoft: "#F6E2D6",
  draftBg: "#FBEBCF",
  draftInk: "#8A5A0B",
  liveBg: "#DDEFE0",
  liveInk: "#1E6B3A",
  danger: "#9E2B20",
  dangerSoft: "#F6DFDB",
};

export const fonts = {
  serif: Platform.select({
    ios: "Georgia",
    android: "serif",
    default: "Georgia, 'Iowan Old Style', 'Times New Roman', serif",
  }),
  sans: Platform.select({
    ios: "System",
    android: "sans-serif",
    default:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  }),
};
