"use client";

import React from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { icons } from "@/assets/icons/icons";

type SocialLinks = {
  whatsapp?: string;
  call?: string;
  mail?: string;
};

interface TeamCardProps {
  name: string;
  bio: string;
  imageSrc: string;
  socialLinks?: SocialLinks;
}

export default function TeamCard({
  name,
  bio,
  imageSrc,
  socialLinks,
}: TeamCardProps) {
  return (
    <Card className="w-full max-w-xs p-0 shadow-none bg-transparent border-0">
      {/* Image */}
      <div className="w-full h-56 relative overflow-hidden bg-[#643F2E]">
        <Image src={imageSrc} alt={name} fill className="object-cover" />
      </div>

      {/* Content */}
      <CardHeader className="text-center">
        <CardTitle className="text-xl font-semibold text-GrayPrimary">
          {name}
        </CardTitle>
      </CardHeader>

      <CardContent className="text-center space-y-2">
        {/* Bio */}
        <p className="text-sm text-muted-foreground leading-relaxed">{bio}</p>

        {/* Icons */}
        <div className="flex justify-center gap-6">
          {socialLinks?.whatsapp && (
            <Link
              href={socialLinks.whatsapp}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
            >
              <Image
                src={icons.whatsApp}
                alt="WhatsApp"
                width={20}
                height={20}
              />
            </Link>
          )}
          {socialLinks?.call && (
            <Link
              href={socialLinks.call}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
            >
              <Image src={icons.call} alt="Call" width={20} height={20} />
            </Link>
          )}
          {socialLinks?.mail && (
            <Link
              href={socialLinks.mail}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
            >
              <Image src={icons.mail} alt="Mail" width={20} height={20} />
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
