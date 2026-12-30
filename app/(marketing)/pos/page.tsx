import type { Metadata } from "next";
import { PosMarketingPage } from "@/components/landing/PosMarketingPage";

export const metadata: Metadata = {
  title: "Your shop on NakuruHub — listings, WhatsApp, and the till",
  description:
    "Sell on NakuruHub with listings and WhatsApp today. NakuruHub POS is the till for the same stock. Paying on the listing comes next. Try the till or WhatsApp a demo.",
  alternates: { canonical: "/pos" },
};

export default function PosPage() {
  return <PosMarketingPage />;
}
