import type { Metadata } from "next";
import { Newsreader, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";
import { DeviceProvider } from "@/components/DeviceProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ReadingProgress } from "@/components/ReadingProgress";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Meera Deshmukh, Ph.D. | HOD, Dept. of AI & Data Science",
  description:
    "Archival faculty dossier and optical research workbench of Dr. Meera Deshmukh, Head of Department, Artificial Intelligence & Data Science.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="font-sans antialiased">
        <DeviceProvider>
          <SmoothScroll>
            <ReadingProgress />
            <AppShell>{children}</AppShell>
          </SmoothScroll>
        </DeviceProvider>
      </body>
    </html>
  );
}
