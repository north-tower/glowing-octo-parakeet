import type { Metadata } from "next";
import { PosMarketingPage } from "@/components/landing/PosMarketingPage";

export const metadata: Metadata = {
  title: "NakuruHub POS - till for shops in Nakuru",
  description:
    "A simple till for your Nakuru shop. Record cash, M-Pesa and credit sales. NakuruHub POS is separate from your marketplace listings.",
  alternates: { canonical: "/pos" },
};

export default function PosPage() {
  return <PosMarketingPage />;
}
