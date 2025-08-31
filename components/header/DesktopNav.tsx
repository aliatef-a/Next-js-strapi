"use client";

import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { navLinks } from "@/constants/navItems";
import { Page } from "@/types";

export default function DesktopNav({
  isSearchOpen,
  pages,
}: {
  isSearchOpen: boolean;
  pages: Page[];
}) {
  const t = useTranslations('Header.nav');
  const locale = useLocale();

  return (
    <nav
      className={`hidden lg:flex items-center space-x-8 ${
        locale === 'ar' ? '' : ''
      } transition-opacity duration-300 ease-in-out ${
        isSearchOpen ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {navLinks.map((link) =>
        link.isDropdown ? (
          <DropdownMenu key={link.key}>
            <DropdownMenuTrigger
              className={`flex items-center text-white hover:text-gray-200 transition-colors ${
                locale === 'ar' ? 'flex-row-reverse' : ''
              }`}
            >
              {t(link.key)}
              <ChevronDown
                className={`h-4 w-4 ${locale === 'ar' ? 'mr-1' : 'ml-1'}`}
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className={`w-[90vw] max-w-[95%] mx-auto p-6 border-0 grid grid-cols-4 gap-4 bg-[#4B2615]/95 text-white shadow-xl ${
                locale === 'ar' ? 'text-right' : 'text-left'
              }`}
              align={locale === 'ar' ? 'end' : 'start'}
            >
              {pages.map((service) => (
                <DropdownMenuItem key={service.id} asChild>
                  <Link
                    href={`/${locale}/services/${service.id}`}
                    className="text-white hover:bg-[#5A3018]/50 p-2 rounded-md transition-colors"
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
          >
            {t(link.key)}
          </Link>
        )
      )}
    </nav>
  );
}