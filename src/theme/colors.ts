const palette = {
  white: "#FFFFFF",
  black: "#000000",

  orange500: "#FF731A",
  orange700: "#B84700",

  neutral50: "#FAFAFA",
  neutral100: "#F5F5F5",
  neutral150: "#EBEBEB",
  neutral200: "#E5E5E5",
  neutral400: "#A3A3A3",
  neutral600: "#636363",
  neutral700: "#303030",
  neutral800: "#222222",
  neutral900: "#171717",
  neutral950: "#151515",

  green400: "#4ADE80",
  green700: "#15803D",

  red400: "#F87171",
  red600: "#DC2626",

  yellow400: "#FACC15",
  yellow700: "#A16207",
} as const;

export interface Colors {
  primary: string;
  onPrimary: string;
  accentText: string;

  background: string;
  surface: string;
  surfaceElevated: string;

  text: string;
  textSecondary: string;

  border: string;

  success: string;
  error: string;
  warning: string;
}

export const lightColors = {
  primary: palette.orange500,
  onPrimary: palette.black,
  accentText: palette.orange700,

  background: palette.white,
  surface: palette.neutral100,
  surfaceElevated: palette.neutral150,

  text: palette.neutral900,
  textSecondary: palette.neutral600,

  border: palette.neutral200,

  success: palette.green700,
  error: palette.red600,
  warning: palette.yellow700,
} as const satisfies Colors;

export const darkColors = {
  primary: palette.orange500,
  onPrimary: palette.black,
  accentText: palette.orange500,

  background: palette.black,
  surface: palette.neutral950,
  surfaceElevated: palette.neutral800,

  text: palette.neutral50,
  textSecondary: palette.neutral400,

  border: palette.neutral700,

  success: palette.green400,
  error: palette.red400,
  warning: palette.yellow400,
} as const satisfies Colors;
