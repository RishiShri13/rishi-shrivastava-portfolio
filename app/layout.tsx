import type { Metadata } from "next";
import "@fontsource/fraunces/300.css";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/700.css";
import "@fontsource/fraunces/400-italic.css";
import "@fontsource/fraunces/500-italic.css";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { portfolio } from "@/data/portfolio";
import Cursor from "@/components/UI/Cursor";
import GridOverlay from "@/components/UI/GridOverlay";
import Background from "@/components/Three/Background";
import AIAssistant from "@/components/UI/AIAssistant/AIAssistantLoader";

export const metadata: Metadata = {
  title: `${portfolio.name.full} — ${portfolio.role}`,
  description: portfolio.heroDescription,
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: `${portfolio.name.full} — ${portfolio.role}`,
    description: portfolio.heroDescription,
    images: [portfolio.images.hero],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-bg text-off-white font-body antialiased">
        <Background />
        <GridOverlay />
        <Cursor />
        <AIAssistant />
        {children}
      </body>
    </html>
  );
}
