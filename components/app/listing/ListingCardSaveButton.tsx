"use client";

import { Heart } from "lucide-react";
import { useCallback, useContext, useSyncExternalStore } from "react";
import { homeCopy } from "@/lib/nakuru/home-i18n";
import type { LandingLang } from "@/lib/nakuru/i18n";
import {
  readSavedListingIds,
  SAVED_LISTINGS_EVENT,
  withToggledSavedId,
  writeSavedListingIds,
} from "@/lib/nakuru/saved-listings";
import {
  ListingSaveContext,
  type ListingSaveHook,
} from "@/components/app/listing/listing-save-context";

type Props = {
  listingId: number | string;
  title: string;
  lang: LandingLang;
};

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(SAVED_LISTINGS_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(SAVED_LISTINGS_EVENT, onStoreChange);
  };
}

/** Guest saving for pages rendered outside the app shell. */
const useLocalSavedListing: ListingSaveHook = (listingId) => {
  const saved = useSyncExternalStore(
    subscribe,
    () => readSavedListingIds().includes(listingId),
    () => false,
  );
  const toggle = useCallback(() => {
    writeSavedListingIds(withToggledSavedId(readSavedListingIds(), listingId));
  }, [listingId]);
  return { saved, toggle };
};

type SaveState = ReturnType<ListingSaveHook>;

export function ListingCardSaveButton({ listingId, title, lang }: Props) {
  const appSave = useContext(ListingSaveContext);
  const id = String(listingId);
  return appSave ? (
    <AppSaveButton useAppSave={appSave} id={id} title={title} lang={lang} />
  ) : (
    <GuestSaveButton id={id} title={title} lang={lang} />
  );
}

type InnerProps = Omit<Props, "listingId"> & { id: string };

function AppSaveButton({
  useAppSave,
  id,
  ...rest
}: InnerProps & { useAppSave: ListingSaveHook }) {
  return <SaveButton {...rest} {...useAppSave(id)} />;
}

function GuestSaveButton({ id, ...rest }: InnerProps) {
  return <SaveButton {...rest} {...useLocalSavedListing(id)} />;
}

function SaveButton({
  title,
  lang,
  saved,
  toggle,
}: Omit<Props, "listingId"> & SaveState) {
  const label = homeCopy(
    saved ? "cardUnsaveAria" : "cardSaveAria",
    lang,
  ).replace("{name}", () => title);

  return (
    <button
      type="button"
      className="lc-save"
      aria-pressed={saved}
      aria-label={label}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle();
      }}
    >
      <span className="lc-save-hit">
        <Heart size={18} className="lc-save-icon" aria-hidden />
      </span>
    </button>
  );
}
