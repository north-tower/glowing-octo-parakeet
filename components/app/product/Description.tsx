import { homeCopy } from "@/lib/nakuru/home-i18n";
import type { LandingLang } from "@/lib/nakuru/i18n";
import {
  cleanDescription,
  descriptionHasContent,
} from "@/lib/nakuru/clean-description";

type Props = {
  lang: LandingLang;
  raw: string | undefined;
};

export function Description({ lang, raw }: Props) {
  const cleaned = cleanDescription(raw);

  if (!descriptionHasContent(cleaned)) return null;

  return (
    <section className="card pd-card pd-about" aria-labelledby="pd-about-h">
      <h2 id="pd-about-h" className="pd-about-title">
        {homeCopy("productAbout", lang)}
      </h2>
      <div className="pd-about-stack">
        {cleaned.paragraphs.map((p) => (
          <p key={p.slice(0, 24)} className="pd-about-body">
            {p}
          </p>
        ))}
        {cleaned.bullets.length ? (
          <ul className="pd-about-bullets">
            {cleaned.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
