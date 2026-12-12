import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
    Cormorant_Garamond,
    Source_Sans_3
} from "next/font/google";

import "./globals.css";

import Header from "@/components/header";
import Navbar from "@/components/navbar";

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["400", "600", "700"],
    variable: "--font-cormorant",
});

const sourceSans = Source_Sans_3({
    subsets: ["latin"],
    variable: "--font-source-sans",
});

export const metadata: Metadata = {
    title: "The Salem Witch Trials Archive",
    description:
        "Educational resources, texts, videos, vocabulary, and student presentations related to the Salem Witch Trials.",
};

export default function RootLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <html
            lang="en"
            className={`${cormorant.variable} ${sourceSans.variable}`}
        >
            <body>
                <Header />
                <Navbar />

                {children}
            </body>
        </html>
    );
}