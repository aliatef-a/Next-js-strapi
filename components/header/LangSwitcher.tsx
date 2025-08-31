"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

type Props = {
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  setIsMobileMenuOpen: (value: boolean) => void;
  setIsSearchOpen: (value: boolean) => void;
};

export default function LangSwitcher({
  isMobileMenuOpen,
  isSearchOpen,
  setIsMobileMenuOpen,
  setIsSearchOpen,
}: Props) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const changeLocale = (newLocale: string) => {
    const newPathname = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPathname, { scroll: false });
    setIsOpen(false);
    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    if (isSearchOpen) setIsSearchOpen(false);
  };

  return (
    <DropdownMenu
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (open && isSearchOpen) setIsSearchOpen(false);
      }}
    >
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-2 bg-white/10 text-white hover:bg-white/20 border-white/20"
        >
          {locale.toString().toUpperCase()}
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="bg-[#4B2615] text-white">
        <DropdownMenuItem onClick={() => changeLocale("en")}>
          EN
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => changeLocale("ar")}>
          AR
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
