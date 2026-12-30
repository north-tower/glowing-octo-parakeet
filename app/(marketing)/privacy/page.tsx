import type { Metadata } from "next";
import { HubLegalPage } from "@/components/landing/hub/HubLegalPage";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How NakuruHub handles account, listing, and message information for the Nakuru marketplace.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <HubLegalPage
      titleEn="Privacy"
      titleSw="Faragha"
      introEn="NakuruHub is a local marketplace for Nakuru, Kenya. This page explains what information the service uses and why."
      introSw="NakuruHub ni soko la ndani la Nakuru, Kenya. Ukurasa huu unaeleza taarifa tunazotumia na kwa nini."
      sections={[
        {
          titleEn: "What we collect",
          titleSw: "Tunachokusanya",
          bodyEn:
            "When you create an account we use your phone number to sign you in. Listings include the title, photos, price, location, and seller details you or a vendor publish. If you message a seller, we store that conversation so both sides can continue it.",
          bodySw:
            "Unapofungua akaunti tunatumia namba yako ya simu kukuweka ndani. Matangazo yana kichwa, picha, bei, mahali, na maelezo ya muuzaji unayochapisha. Ukimtumia muuzaji ujumbe, tunahifadhi mazungumzo hayo ili pande zote ziendelee.",
        },
        {
          titleEn: "How we use it",
          titleSw: "Jinsi tunavyotumia",
          bodyEn:
            "We use this information to show listings, help buyers contact sellers, keep vendor shops working, and protect the marketplace from abuse. We do not sell personal information.",
          bodySw:
            "Tunatumia taarifa hizi kuonyesha matangazo, kusaidia wanunuzi kuwasiliana na wauzaji, kuendesha maduka, na kulinda soko dhidi ya matumizi mabaya. Hatuuzi taarifa binafsi.",
        },
        {
          titleEn: "What other people can see",
          titleSw: "Wengine wanaweza kuona nini",
          bodyEn:
            "Public listings show the item, price, general location, and seller name. Phone numbers and WhatsApp details appear when a seller chooses to share them on a listing or shop.",
          bodySw:
            "Matangazo ya umma yanaonyesha bidhaa, bei, eneo, na jina la muuzaji. Namba za simu na WhatsApp huonekana muuzaji anapochagua kuzishiriki kwenye tangazo au duka.",
        },
        {
          titleEn: "Your choices",
          titleSw: "Chaguo zako",
          bodyEn:
            "You can browse without an account. Signed-in users can update shop details and ask staff to correct or remove a listing. For a privacy request, use Contact on this site or message NakuruHub staff through the app.",
          bodySw:
            "Unaweza kuvinjari bila akaunti. Watumiaji walioingia wanaweza kusasisha maelezo ya duka na kuomba marekebisho au kufutwa kwa tangazo. Kwa ombi la faragha, tumia Wasiliana kwenye tovuti hii au tuma ujumbe kwa wafanyakazi wa NakuruHub kupitia programu.",
        },
      ]}
    />
  );
}
