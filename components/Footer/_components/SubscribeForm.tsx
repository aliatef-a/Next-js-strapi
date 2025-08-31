"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { subscribe } from "@/services/endpoints";
import { useTranslations, useLocale } from "next-intl";

export default function SubscribeForm() {
  const t = useTranslations("Footer.subscribe");
  const locale = useLocale();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await subscribe(email);
      toast.success(t("success"));
      setEmail("");
    } catch {
      toast.error(t("error"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xs">
      <form
        onSubmit={handleSubmit}
        className={`relative w-full flex ${
          locale === "ar" ? "justify-end" : "justify-center"
        }`}
      >
        <Input
          type="email"
          placeholder={t("placeholder")}
          className={`bg-white/10 border-white/20 text-white placeholder:text-white/50 h-10 ${
            locale === "ar" ? "text-right" : "text-left"
          }`}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button
          type="submit"
          size="sm"
          className={`absolute text-white text-xs inset-y-0 m-auto ${
            locale === "ar" ? "left-2" : "right-2"
          } bg-[#4B2615] hover:bg-[#4B2615]/50`}
          disabled={isLoading}
        >
          {isLoading ? t("loading") : t("button")}
        </Button>
      </form>
    </div>
  );
}