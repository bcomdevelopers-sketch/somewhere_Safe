
import "./globals.css";

export const metadata = {
  title: "Somewhere Safe",
  description: "A little place of peace, made with warmth.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
