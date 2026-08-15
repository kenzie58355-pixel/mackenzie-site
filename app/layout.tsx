import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono, Caveat } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
subsets: ["latin"],
weight: ["400", "500", "600"],
variable: "--font-fraunces",
});

const inter = Inter({
subsets: ["latin"],
weight: ["400", "500", "600"],
variable: "--font-inter",
});

const plexMono = IBM_Plex_Mono({
subsets: ["latin"],
weight: ["400", "500"],
variable: "--font-plex-mono",
});

const caveat = Caveat({
subsets: ["latin"],
weight: ["600"],
variable: "--font-caveat",
});

export const metadata: Metadata = {
title: "Mackenzie Peterson",
description:
"Remote Operations · Education Technology · Behavioral Health",
};

export default function RootLayout({
children,
}: {
children: React.ReactNode;
}) {
return (
<html lang="en">
<body
className={`${fraunces.variable} ${inter.variable} ${plexMono.variable} ${caveat.variable} font-body`}
>
{children}
</body>
</html>
);
}
