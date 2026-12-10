import localFont from "next/font/local";

export const diatypeRegular = localFont({
  src: "./ABCDiatype-Regular.woff2",
  variable: "--font-diatype-regular",
  display: "swap",
});

export const diatypeMedium = localFont({
  src: "./ABCDiatype-Medium.woff2",
  variable: "--font-diatype-medium",
  display: "swap",
  preload: false,
});

export const diatypeMonoRegular = localFont({
  src: "./ABCDiatypeMono-Regular.woff2",
  variable: "--font-diatype-mono-regular",
  display: "swap",
});

export const diatypeMonoMedium = localFont({
  src: "./ABCDiatypeMono-Medium.woff2",
  variable: "--font-diatype-mono-medium",
  display: "swap",
});

export const diatypeCondensedMedium = localFont({
  src: "./ABCDiatypeCondensed-Medium.woff2",
  variable: "--font-diatype-condensed-medium",
  display: "swap",
});
