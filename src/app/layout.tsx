import type { Metadata } from "next";
import { Golos_Text } from "next/font/google";
import { DefectsProvider } from "@/context/DefectsContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const golos = Golos_Text({
  variable: "--font-golos",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: { default: "SmartCity.AI — мониторинг дорог", template: "%s · SmartCity.AI" },
  description: "Учебный проект: фотофиксация дорожных дефектов Петропавловска, демо-анализ ИИ и назначение бригад.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${golos.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <DefectsProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[2000] focus:rounded-ctl focus:bg-surface focus:px-4 focus:py-2"
          >
            Перейти к содержимому
          </a>
          <Header />
          <main id="main" className="mx-auto w-full max-w-[77.5rem] flex-1 px-4 pb-14 md:px-5">
            {children}
          </main>
          <Footer />
        </DefectsProvider>
      </body>
    </html>
  );
}
