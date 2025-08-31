"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import DesktopNav from "./DesktopNav";
import SearchBar from "./SearchBar";
import MobileNav from "./MobileNav";
import { Page } from "@/types";

export default function Header({ pages }: { pages: Page[] }) {
  const t = useTranslations("Header");
  const locale = useLocale();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "lg:bg-[#4B2615]/95 lg:shadow-lg lg:backdrop-blur-md bg-transparent"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 text-white flex items-center justify-between">
        {/* Logo */}
        <Link href={`/${locale}`}>
          <p className="text-2xl font-bold">{t("logo")}</p>
        </Link>

        {/* Desktop Navigation */}
        <DesktopNav pages={pages} isSearchOpen={isSearchOpen} />

        {/* Search, LangSwitcher, Book Appointment, and Mobile Menu Toggle */}
        <SearchBar
          pages={pages}
          isMobileMenuOpen={isMobileMenuOpen}
          isSearchOpen={isSearchOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
          setIsSearchOpen={setIsSearchOpen}
        />
      </div>

      {/* Mobile Navigation (Slide-in Menu) */}
      <MobileNav
        scrolled={scrolled}
        pages={pages}
        isMobileMenuOpen={isMobileMenuOpen}
        isSearchOpen={isSearchOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        setIsSearchOpen={setIsSearchOpen}
      />
    </header>
  );
}
