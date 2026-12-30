import type { Metadata } from "next";
import { HubLegalPage } from "@/components/landing/hub/HubLegalPage";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms for using NakuruHub to browse, list, and contact sellers in Nakuru, Kenya.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <HubLegalPage
      titleEn="Terms"
      titleSw="Masharti"
      introEn="These terms cover browsing, listing, and contacting people on NakuruHub. By using the marketplace you agree to them."
      introSw="Masharti haya yanahusu kuvinjari, kuweka matangazo, na kuwasiliana na watu kwenye NakuruHub. Kwa kutumia soko unayakubali."
      sections={[
        {
          titleEn: "The marketplace",
          titleSw: "Soko",
          bodyEn:
            "NakuruHub helps people in Nakuru find and list homes, cars, goods, jobs, and services. We host listings. We are not the buyer or seller in a deal unless a listing clearly says otherwise.",
          bodySw:
            "NakuruHub inasaidia watu wa Nakuru kupata na kuweka nyumba, magari, bidhaa, kazi, na huduma. Tunahifadhi matangazo. Sisi si mnunuzi wala muuzaji katika biashara isipokuwa tangazo liseme hivyo wazi.",
        },
        {
          titleEn: "Listings",
          titleSw: "Matangazo",
          bodyEn:
            "Sellers must post accurate titles, prices, photos, and locations, and they must have the right to offer the item or service. We may hide or remove listings that are misleading, illegal, or incomplete.",
          bodySw:
            "Wauzaji lazima waweke vichwa, bei, picha, na maeneo sahihi, na wawe na haki ya kutoa bidhaa au huduma. Tunaweza kuficha au kuondoa matangazo yanayopotosha, yaliyo kinyume cha sheria, au yasiyokamilika.",
        },
        {
          titleEn: "Contact and payment",
          titleSw: "Mawasiliano na malipo",
          bodyEn:
            "Buyers and sellers arrange viewing, delivery, and payment with each other. Check the item, the person, and the meeting place before you pay. NakuruHub is not responsible for a deal that happens off the platform.",
          bodySw:
            "Wanunuzi na wauzaji hupanga kutazama, usafirishaji, na malipo wao kwa wao. Kagua bidhaa, mtu, na mahali kabla ya kulipa. NakuruHub haiwajibiki kwa biashara inayofanyika nje ya jukwaa.",
        },
        {
          titleEn: "Accounts",
          titleSw: "Akaunti",
          bodyEn:
            "Keep your sign-in details private. Do not use NakuruHub to scam, harass, or post someone else's information. We may suspend an account that breaks these terms.",
          bodySw:
            "Linda maelezo yako ya kuingia. Usitumie NakuruHub kudanganya, kunyanyasa, au kuchapisha taarifa za mtu mwingine. Tunaweza kusimamisha akaunti inayokiuka masharti haya.",
        },
      ]}
    />
  );
}
