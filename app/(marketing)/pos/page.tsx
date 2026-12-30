import type { Metadata } from "next";
import { PosMarketingPage } from "@/components/landing/PosMarketingPage";

export const metadata: Metadata = {
  title: "NakuruHub POS — till for shops in Nakuru",
  description:
    "Listings and WhatsApp on NakuruHub. NakuruHub POS is a separate till for cash, M-Pesa, and credit at the counter. Try the till or WhatsApp a demo.",
  alternates: { canonical: "/pos" },
};

export default function PosPage() {
  return <PosMarketingPage />;
}
