import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Chamba - Tu próxima chamba está a un toque",
  description:
    "Conectamos trabajadores con empleadores para tareas del día a día. Rápido, confiable, cerca de ti. Disponible para iOS y Android.",
  keywords: [
    "chamba",
    "trabajo",
    "empleo",
    "servicios",
    "argentina",
    "app",
    "trabajadores",
    "empleadores",
  ],
  openGraph: {
    title: "Chamba - Tu próxima chamba está a un toque",
    description:
      "Conectamos trabajadores con empleadores para tareas del día a día.",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
