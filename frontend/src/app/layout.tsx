import "@/src/index.css";
import { QueryProvider } from "@/src/providers/QueryProvider";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Olympus Manager",
  description: "Sistema de gerenciamento de projetos",
  icons: {
    icon: "/iconeO.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}