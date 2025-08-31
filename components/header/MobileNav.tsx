"use client";

import { ChevronDown, Search, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { navLinks } from "@/constants/navItems";
import LangSwitcher from "./LangSwitcher";
import { Page } from "@/types";

type Props = {
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  setIsMobileMenuOpen: (value: boolean) => void;
  setIsSearchOpen: (value: boolean) => void;
  pages: Page[];
  scrolled: boolean;
};

export default function MobileNav({
  isMobileMenuOpen,
  isSearchOpen,
  setIsMobileMenuOpen,
  setIsSearchOpen,
  pages,
  scrolled,
}: Props) {
  const t = useTranslations("Header");
  const locale = useLocale();

  return (
    <>
      {/* Overlay for dimming background */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/50 transition-opacity duration-300 ease-in-out z-40 ${
          isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Slide-in Sidebar */}
      <nav
        className={`lg:hidden fixed top-0 ${
          locale === "ar" ? "left-0" : "right-0"
        } h-full w-64 bg-[#4B2615] border-${
          locale === "ar" ? "r" : "l"
        } border-white/20 transition-transform duration-300 ease-in-out z-50 ${
          isMobileMenuOpen
            ? "translate-x-0"
            : locale === "ar"
            ? "-translate-x-full"
            : "translate-x-full"
        }
        ${scrolled ? "shadow-lg" : "shadow-none"}
        `}
      >
        <div
          className={`flex flex-col p-4 space-y-4 text-white ${
            locale === "ar" ? "items-end text-right" : "items-start text-left"
          }`}
        >
          {/* Close Button */}
          <button
            className={`p-2 hover:bg-[#5A3018]/50 rounded-full transition-colors ${
              locale === "ar" ? "self-start" : "self-end"
            }`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="h-6 w-6" />
          </button>

          {/* Navigation Links */}
          {navLinks.map((link) =>
            link.isDropdown ? (
              <DropdownMenu key={link.key}>
                <DropdownMenuTrigger
                  className={`flex items-center text-white hover:text-gray-200 transition-colors ${
                    locale === "ar" ? "flex-row-reverse" : ""
                  }`}
                >
                  {t("nav." + link.key)}
                  <ChevronDown
                    className={`h-4 w-4 ${locale === "ar" ? "mr-1" : "ml-1"}`}
                  />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className={`w-full p-4 grid grid-cols-2 gap-2 bg-[#4B2615]/95 text-white shadow-xl ${
                    locale === "ar" ? "text-right" : "text-left"
                  }`}
                  align={locale === "ar" ? "end" : "start"}
                >
                  {pages.map((service) => (
                    <DropdownMenuItem key={service.id} asChild>
                      <Link
                        href={`/${locale}/services/${service.id}`}
                        className="text-white hover:bg-[#5A3018]/50 p-2 rounded-md transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {service.title}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={link.key}
                href={`/${locale}${link.href}`}
                className="text-white hover:text-gray-200 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t("nav." + link.key)}
              </Link>
            )
          )}

          {/* Search Bar */}
          <div
            className={`flex items-center ${
              locale === "ar" ? "space-x-reverse space-x-2" : "space-x-2"
            }`}
          >
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-[#5A3018]/50 rounded-full transition-colors"
            >
              {isSearchOpen ? (
                <X className="h-5 w-5 text-white" />
              ) : (
                <Search className="h-5 w-5 text-white" />
              )}
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isSearchOpen ? "w-full opacity-100" : "w-0 opacity-0"
              }`}
            >
              <input
                type="text"
                placeholder={t("searchPlaceholder")}
                className="w-full p-2 bg-[#4B2615] text-white placeholder-gray-300 border border-white/20 rounded-md focus:outline-none focus:ring-0"
              />
            </div>
          </div>

          {/* LangSwitcher */}
          <LangSwitcher
            isMobileMenuOpen={isMobileMenuOpen}
            isSearchOpen={isSearchOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            setIsSearchOpen={setIsSearchOpen}
          />

          {/* Book Appointment */}
          <Button
            variant="outline"
            asChild
            className="text-white !bg-transparent border-white hover:bg-white/20 hover:text-white"
          >
            <Link
              href={`/${locale}/book-appointment`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t("bookAppointment")}
            </Link>
          </Button>
        </div>
      </nav>
    </>
  );
}
