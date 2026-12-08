import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grupo Influente | Diferentes negócios. Infinitas possibilidades.",
  description: "Conheça o Grupo Influente, um ecossistema empresarial que conecta marcas, pessoas e experiências por meio da comunicação, da mídia, da tecnologia e do entretenimento.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Grupo Influente",
    title: "Grupo Influente | Diferentes negócios. Infinitas possibilidades.",
    description: "Comunicação. Mídia. Tecnologia. Experiências.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
