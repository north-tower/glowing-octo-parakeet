"use client";

import { Bi } from "@/components/landing/Bi";
import { posWhatsAppDemoHref } from "@/lib/seo/pos-url";

export function WhatsAppDemoLink({ className }: { className?: string }) {
  const href = posWhatsAppDemoHref("/pos");
  if (!href) return null;
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="whatsapp-demo"
    >
      <Bi en="WhatsApp a demo" sw="WhatsApp demo" />
    </a>
  );
}
