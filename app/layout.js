
import "./globals.css";

export const metadata = {
  title: "Everyday Sparkle | ZV Products",
  description: "Discover elegant everyday jewellery by ZV Products."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
