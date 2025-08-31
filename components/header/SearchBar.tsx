"use client";

import { Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "@/hooks/useDebounce";
import { Page } from "@/types";
import LangSwitcher from "./LangSwitcher";
import { AnimatePresence, motion } from "framer-motion";

type Props = {
  isSearchOpen: boolean;
  setIsSearchOpen: (value: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (value: boolean) => void;
  pages: Page[];
};

export default function SearchBar({
  isSearchOpen,
  setIsSearchOpen,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  pages,
}: Props) {
  const t = useTranslations("Header");
  const locale = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const debouncedQuery = useDebounce(searchQuery, 300);
  const [filteredServices, setFilteredServices] = useState<Page[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Filter services
  useEffect(() => {
    if (debouncedQuery) {
      const filtered = pages.filter((service) =>
        service.title.toLowerCase().includes(debouncedQuery.toLowerCase())
      );
      setFilteredServices(filtered);
    } else {
      setFilteredServices([]);
    }

    // Update URL
    const newParams = new URLSearchParams(searchParams);

    if (debouncedQuery) {
      newParams.set("q", debouncedQuery);
    } else {
      newParams.delete("q");
    }
    router.replace(`${pathname}?${newParams.toString()}`, { scroll: false });
  }, [debouncedQuery, searchParams]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    }
    if (isSearchOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSearchOpen, setIsSearchOpen]);

  return (
    <div
      className={`flex items-center relative ${
        locale === "ar" ? "space-x-reverse space-x-4" : "space-x-4"
      }`}
    >
      {/* Search (Desktop) */}
      <div
        className={`hidden lg:flex items-center ${
          locale === "ar" ? "flex-row-reverse" : ""
        }`}
        ref={dropdownRef}
      >
        {/* Toggle Button */}
        <button
          onClick={() => setIsSearchOpen(!isSearchOpen)}
          className="p-2 hover:bg-[#5A3018]/50 rounded-full transition-colors z-10"
        >
          {isSearchOpen ? (
            <X className="h-5 w-5 text-white" />
          ) : (
            <Search className="h-5 w-5 text-white" />
          )}
        </button>

        {/* Input */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={
            isSearchOpen
              ? { width: "16rem", opacity: 1 }
              : { width: 0, opacity: 0 }
          }
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <input
            type="text"
            placeholder={t("searchPlaceholder")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full p-2 bg-[#4B2615] text-white placeholder-gray-300 border border-white/20 rounded-md focus:outline-none ${
              locale === "ar" ? "text-right" : "text-left"
            }`}
          />
        </motion.div>

        {/* Results Dropdown with Framer Motion */}
        <AnimatePresence>
          {isSearchOpen && filteredServices.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={`absolute z-20 top-12 mt-2 w-64 bg-[#4B2615] border border-white/20 rounded-md shadow-lg ${
                locale === "ar" ? "right-0" : "left-9"
              }`}
            >
              <div className="p-2 space-y-1">
                {filteredServices.map((service) => (
                  <Link
                    key={service.id}
                    href={`/${locale}/services/${service.id}`}
                    className={`block p-2 text-white hover:bg-[#5A3018]/50 rounded-md ${
                      locale === "ar" ? "text-right" : "text-left"
                    }`}
                    onClick={() => setIsSearchOpen(false)}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lang Switcher (Desktop) */}
      <div className="hidden lg:block">
        <LangSwitcher
          isMobileMenuOpen={isMobileMenuOpen}
          isSearchOpen={isSearchOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
          setIsSearchOpen={setIsSearchOpen}
        />
      </div>

      {/* Book Appointment */}
      <Button
        variant="outline"
        asChild
        className={`hidden lg:block text-white !bg-transparent border-white hover:bg-white/20 hover:text-white transition-opacity duration-300 ${
          isSearchOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <Link href={`/${locale}/book-appointment`}>{t("bookAppointment")}</Link>
      </Button>

      {/* Mobile Menu */}
      <button
        className="lg:hidden p-2 hover:bg-[#5A3018]/50 rounded-full transition-colors"
        onClick={() => {
          setIsMobileMenuOpen(!isMobileMenuOpen);
          if (isSearchOpen) setIsSearchOpen(false);
        }}
      >
        {isMobileMenuOpen ? (
          <X className="h-6 w-6 text-white" />
        ) : (
          <Menu className="h-6 w-6 text-white" />
        )}
      </button>
    </div>
  );
}
