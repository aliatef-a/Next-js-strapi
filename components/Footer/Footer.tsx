import { getTranslations, getLocale } from "next-intl/server";
import { icons } from "@/assets/icons/icons";
import Image from "next/image";
import Link from "next/link";
import SubscribeForm from "./_components/SubscribeForm";

export default async function Footer() {
  const t = await getTranslations("Footer");
  const locale = await getLocale();

  const footerLinks = [
    { key: "about", href: "/about" },
    { key: "strategy", href: "/strategy" },
    { key: "advantages", href: "/advantages" },
    { key: "socialResponsibility", href: "/social-responsibility" },
    { key: "services", href: "/services" },
  ];

  return (
    <footer className="bg-[#4B2615] text-white mt-10" id="contact">
      <div className="container py-10">
        {/* Top Section */}
        <div
          className={`flex flex-col lg:flex-row ${
            locale === "ar"
              ? "justify-start lg:flex-row-reverse"
              : "justify-end"
          } items-center gap-6 pb-6 border-b border-white/20`}
        >
          {/* Subscription Box */}
          <SubscribeForm />

          {/* Contacts + Social */}
          <div
            className={`flex flex-col ${
              locale === "ar" ? "items-start" : "items-center lg:items-end"
            } gap-3`}
          >
            <div
              className={`flex gap-4 ${
                locale === "ar" ? "flex-row-reverse" : ""
              }`}
            >
              <p className="font-semibold">{t("contacts")}</p>
              <Link
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={icons.twitter}
                  alt="Twitter"
                  className="w-6 h-6 transition-transform duration-300 hover:scale-125 hover:opacity-80"
                />
              </Link>
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={icons.facebook}
                  alt="Facebook"
                  className="w-6 h-6 transition-transform duration-300 hover:scale-125 hover:opacity-80"
                />
              </Link>
              <Link href="mailto:example@gmail.com">
                <Image
                  src={icons.gmail}
                  alt="Gmail"
                  className="w-6 h-6 transition-transform duration-300 hover:scale-125 hover:opacity-80"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          className={`flex flex-col lg:flex-row ${
            locale === "ar" ? "lg:flex-row-reverse" : ""
          } justify-between items-center py-6 text-sm gap-4`}
        >
          {/* Left Copyright (Right in RTL) */}
          <div
            className={`flex flex-wrap ${
              locale === "ar" ? "justify-end" : "justify-center lg:justify-end"
            } gap-6`}
          >
            {footerLinks.map((link) => (
              <Link
                key={link.key}
                href={`/${locale}${link.href}`}
                className="hover:underline"
              >
                {t(link.key)}
              </Link>
            ))}
          </div>

          {/* Right Links (Left in RTL) */}
          <p className="text-white/70">{t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
