import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#1f2937",
    textSecondary: "#6b7280",
    buttonText: "#FFFFFF",
    tabIconDefault: "#687076",
    tabIconSelected: "#3b82f6",
    link: "#3b82f6",
    backgroundRoot: "#f0f9ff",
    backgroundDefault: "#FFFFFF",
    backgroundSecondary: "#f8fafc",
    backgroundTertiary: "#e5e7eb",
    deepBlue: "#1e3a8a",
    skyBlue: "#3b82f6",
    lightBlue: "#dbeafe",
    border: "#e5e7eb",
    success: "#10b981",
    error: "#ef4444",
  },
  dark: {
    text: "#ECEDEE",
    textSecondary: "#9BA1A6",
    buttonText: "#FFFFFF",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: "#3b82f6",
    link: "#3b82f6",
    backgroundRoot: "#0f172a",
    backgroundDefault: "#1e293b",
    backgroundSecondary: "#334155",
    backgroundTertiary: "#475569",
    deepBlue: "#60a5fa",
    skyBlue: "#3b82f6",
    lightBlue: "#1e3a5f",
    border: "#475569",
    success: "#10b981",
    error: "#ef4444",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 8,
  sm: 10,
  md: 12,
  lg: 16,
  xl: 24,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 28,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 24,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 20,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    fontWeight: "400" as const,
  },
  link: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
