"use client";

import { useMemo, useState } from "react";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import type { LandingLang } from "@/lib/nakuru/i18n";
import { OUTSIDE_LOCATION_NAME, searchLocations } from "@/lib/nakuru/locations";
import { IconCheck, IconMapPin } from "@/components/app/icons/LineIcons";

type Props = {
  area: string;
  lang: LandingLang;
  onSelect: (zone: string) => void;
  nakuruOnly?: boolean;
  onUseLocation?: () => void;
  useLocationBusy?: boolean;
  showTitle?: boolean;
};

export function LocationPickerList({
  area,
  lang,
  onSelect,
  nakuruOnly,
  onUseLocation,
  useLocationBusy,
  showTitle = true,
}: Props) {
  const [q, setQ] = useState("");
  const hits = useMemo(
    () => searchLocations(q, { hideOutside: nakuruOnly }),
    [q, nakuruOnly],
  );

  const estates = hits.filter((h) => h.kind === "estate");
  const towns = hits.filter(
    (h) => h.kind === "town" && h.name !== OUTSIDE_LOCATION_NAME,
  );
  const outside = hits.find((h) => h.name === OUTSIDE_LOCATION_NAME);

  const empty = hits.length === 0;
  const title = nakuruOnly
    ? lang === "sw"
      ? "Eneo la duka"
      : "Shop area"
    : homeCopy("zoneSheetTitle", lang);

  return (
    <>
      {showTitle ? <h2 className="pwa-sheet-title">{title}</h2> : null}
      {onUseLocation ? (
        <button
          type="button"
          className="btn s zone-sheet-locate"
          disabled={useLocationBusy}
          onClick={() => onUseLocation()}
        >
          <IconMapPin size={18} />
          {useLocationBusy
            ? lang === "sw"
              ? "Inatafuta eneo…"
              : "Finding your location…"
            : lang === "sw"
              ? "Tumia eneo langu"
              : "Use my location"}
        </button>
      ) : null}
      <label className="zone-sheet-search">
        <span className="sr-only">
          {lang === "sw" ? "Tafuta eneo" : "Search area"}
        </span>
        <input
          type="search"
          value={q}
          autoComplete="off"
          placeholder={lang === "sw" ? "Tafuta eneo…" : "Search area…"}
          onChange={(e) => setQ(e.target.value)}
        />
      </label>
      {empty ? (
        <p className="zone-sheet-empty m">
          {lang === "sw"
            ? "Hakuna eneo linalolingana. Jaribu tahajia nyingine."
            : "No matching area. Try another spelling."}
        </p>
      ) : (
        <div className="zone-sheet-scroll">
          {estates.length ? (
            <>
              <p className="zone-sheet-group">Nakuru</p>
              <ul className="zone-sheet-list" role="listbox" aria-label="Nakuru">
                {estates.map((h) => (
                  <LocationRow
                    key={h.name}
                    name={h.name}
                    selected={h.name === area}
                    onSelect={onSelect}
                  />
                ))}
              </ul>
            </>
          ) : null}
          {towns.length ? (
            <>
              <p className="zone-sheet-group">
                {lang === "sw" ? "Miji ya karibu" : "Nearby towns"}
              </p>
              <ul
                className="zone-sheet-list"
                role="listbox"
                aria-label="Nearby towns"
              >
                {towns.map((h) => (
                  <LocationRow
                    key={h.name}
                    name={h.name}
                    selected={h.name === area}
                    onSelect={onSelect}
                  />
                ))}
              </ul>
            </>
          ) : null}
          {outside ? (
            <>
              <div className="zone-sheet-divider" role="separator" />
              <button
                type="button"
                className={`zone-sheet-row zone-sheet-row--waitlist${
                  area === outside.name ? " is-selected" : ""
                }`}
                onClick={() => onSelect(outside.name)}
              >
                <span className="zone-sheet-label">
                  <span className="zone-sheet-wait-name">{outside.name}</span>
                  <span className="zone-sheet-wait-hint m">
                    {homeCopy("zoneWaitlistHint", lang)}
                  </span>
                </span>
                {area === outside.name ? (
                  <span className="zone-sheet-check" aria-hidden>
                    <IconCheck size={20} />
                  </span>
                ) : null}
              </button>
            </>
          ) : null}
        </div>
      )}
    </>
  );
}

function LocationRow({
  name,
  selected,
  onSelect,
}: {
  name: string;
  selected: boolean;
  onSelect: (name: string) => void;
}) {
  return (
    <li role="none">
      <button
        type="button"
        role="option"
        aria-selected={selected}
        className={`zone-sheet-row${selected ? " is-selected" : ""}`}
        onClick={() => onSelect(name)}
      >
        <span className="zone-sheet-label">{name}</span>
        {selected ? (
          <span className="zone-sheet-check" aria-hidden>
            <IconCheck size={20} />
          </span>
        ) : null}
      </button>
    </li>
  );
}
