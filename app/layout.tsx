import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Chamba — Encontrá trabajo o ayuda cerca tuyo",
  description:
    "Chamba conecta trabajadores y empleadores para trabajos del día a día: limpieza, mudanzas, plomería y más. Publicá tareas, recibí postulantes verificados y pagá de forma segura. Disponible en Argentina.",
  keywords: [
    "chamba",
    "trabajo",
    "empleo",
    "servicios",
    "argentina",
    "app",
    "trabajadores",
    "empleadores",
    "changas",
    "trabajo cerca",
    "buscar trabajo",
    "contratar trabajadores",
  ],
  openGraph: {
    title: "Chamba — Encontrá trabajo o ayuda cerca tuyo",
    description:
      "Conectamos trabajadores y empleadores para trabajos del día a día. Rápido, confiable, cerca de vos.",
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
