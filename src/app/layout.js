import "../styles/globals.css";

export const metadata = {
  title: "BodyZone - Khordha, Odisha | Gym & Fitness Center",
  description:
    "BodyZone Gym - modern equipment, certified trainers, group classes in Khordha, Odisha.",
};

export default function RootLayout({ children }) {
  // These env vars are available on the server (layout runs server-side)
  const theme = process.env.NEXT_PUBLIC_THEME_COLOR || "#E53935";
  const bg = process.env.NEXT_PUBLIC_BG_COLOR || "#0f172a"; // optional override

  // Set CSS custom properties inline on body so client components can use var(--theme-color)
  const bodyStyle = {
    "--theme-color": theme,
    "--bg-color": bg,
  };

  return (
    <html lang="en">
      <body style={bodyStyle}>{children}</body>
    </html>
  );
}
