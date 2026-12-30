"use client";

import { Heart } from "lucide-react";
import { useCallback, useSyncExternalStore } from "react";
import {
  readSavedListingIds,
  withToggledSavedId,
  writeSavedListingIds,
} from "@/lib/nakuru/saved-listings";

const SAVE_EVENT = "nh:saved-listings";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(SAVE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(SAVE_EVENT, onStoreChange);
  };
}

type Props = {
  listingId: string;
  title: string;
};

export function HubSaveButton({ listingId, title }: Props) {
  const getSnapshot = useCallback(
    () => readSavedListingIds().includes(listingId),
    [listingId],
  );
  const saved = useSyncExternalStore(subscribe, getSnapshot, () => false);

  return (
    <button
      type="button"
      className={saved ? "hh-save is-on" : "hh-save"}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from saved` : `Save ${title}`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        const next = withToggledSavedId(readSavedListingIds(), listingId);
        writeSavedListingIds(next);
        window.dispatchEvent(new Event(SAVE_EVENT));
      }}
    >
      <Heart size={16} strokeWidth={1.75} aria-hidden />
    </button>
  );
}
