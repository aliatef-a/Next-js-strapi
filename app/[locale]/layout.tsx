import type { Metadata } from "next";
import { DM_Sans, Tajawal } from "next/font/google";
import "./globals.css";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Footer from "@/components/Footer/Footer";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/header/Navbar";
import { getTranslations } from "next-intl/server";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
});

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  // Check if the locale is supported
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  {
    return (
      <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
        <body
          className={`${dmSans.variable} ${tajawal.variable} antialiased ${
            locale === "ar" ? "font-tajawal" : "font-dm-sans"
          }`}
        >
          <NextIntlClientProvider>
            <Navbar />
            {children}
            <Toaster position="top-right" />
            <Footer />
          </NextIntlClientProvider>
        </body>
      </html>
    );
  }
}

export async function generateMetadata() {
  const t = await getTranslations();
  return {
    title: t("Meta.home.title"),
    description: t("Meta.home.description"),
    keywords: t("Meta.home.keywords"),
  };
}
