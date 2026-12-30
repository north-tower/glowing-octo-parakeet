"use client";

import { apiFetch, ApiError, type JsonFetch } from "@/lib/nakuru/api";
import { MAX_IMAGE_BYTES } from "@/lib/nakuru/data/constants";
import { resizeImageFile } from "@/lib/nakuru/resize-image";
import type { ListingMode } from "@/lib/nakuru/types";
import {
  useCategories,
  type CategoryPublicApiRow,
} from "@/lib/nakuru/use-categories";
import {
  IconCamera,
  IconPlus,
  IconX,
} from "@/components/app/icons/LineIcons";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { SearchableCategorySelect } from "@/components/app/vendor/SearchableCategorySelect";
import {
  defaultListingCategorySlug,
  listingLeavesForVendor,
  parentSlugForCustomCategory,
  vendorRootLabels,
  visibleOfficialRoots,
} from "@/lib/nakuru/vendor-category-pick";

function listingModeForSlug(
  slug: string,
  rows: { slug: string; listingMode: ListingMode }[],
): ListingMode {
  return rows.find((r) => r.slug === slug)?.listingMode ?? "shop";
}

type Props = {
  vendorId: string;
  vendorCategories: string[];
  shopArea: string | null;
  toast: (msg: string) => void;
  onPublished?: () => void;
  fetchFn?: JsonFetch;
  createPath?: string;
};

const PHOTO_SLOTS = 4;

export function VendorProductForm({
  vendorId,
  vendorCategories,
  shopArea,
  toast,
  onPublished,
  fetchFn = apiFetch,
  createPath = "/api/products",
}: Props) {
  const { rows: directoryRows, upsertRow } = useCategories();
  const mainCategories = useMemo(
    () => visibleOfficialRoots(directoryRows),
    [directoryRows],
  );
  const [rootSlug, setRootSlug] = useState<string | null>(null);
  const listingOptions = useMemo(
    () =>
      rootSlug ? listingLeavesForVendor(directoryRows, [rootSlug]) : [],
    [directoryRows, rootSlug],
  );
  const officialOptions = listingOptions.filter((r) => r.kind === "official");
  const communityOptions = listingOptions.filter((r) => r.kind === "community");
  const shopSections = useMemo(
    () => vendorRootLabels(vendorCategories, directoryRows),
    [vendorCategories, directoryRows],
  );

  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const selectedListingMode = selectedSlug
    ? listingModeForSlug(selectedSlug, directoryRows)
    : null;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [photos, setPhotos] = useState<(string | null)[]>(() =>
    Array.from({ length: PHOTO_SLOTS }, () => null),
  );
  const [imageBusy, setImageBusy] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const photoSlotRef = useRef(0);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const priceInputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [catCreateBusy, setCatCreateBusy] = useState(false);

  const preferredDefault = useMemo(
    () =>
      defaultListingCategorySlug(
        listingOptions,
        rootSlug ? [rootSlug] : vendorCategories,
        directoryRows,
      ),
    [listingOptions, rootSlug, vendorCategories, directoryRows],
  );

  useEffect(() => {
    const allowedRoots = new Set(mainCategories.map((row) => row.slug));
    if (!allowedRoots.size) {
      setRootSlug(null);
      return;
    }
    setRootSlug((prev) => {
      if (prev && allowedRoots.has(prev)) return prev;
      const fromVendor = vendorCategories.find((slug) => allowedRoots.has(slug));
      return fromVendor ?? mainCategories[0]!.slug;
    });
  }, [mainCategories, vendorCategories]);

  useEffect(() => {
    const allowed = new Set(listingOptions.map((row) => row.slug));
    if (!allowed.size) {
      setSelectedSlug(null);
      return;
    }
    setSelectedSlug((prev) => {
      if (prev && allowed.has(prev)) return prev;
      return preferredDefault ?? listingOptions[0]!.slug;
    });
  }, [listingOptions, preferredDefault]);

  const createCustomCategory = async (label: string): Promise<boolean> => {
    if (catCreateBusy || busy) return false;
    const trimmed = label.trim();
    if (trimmed.length < 2) {
      toast("Category name needs at least 2 characters.");
      return false;
    }
    const parentSlug = parentSlugForCustomCategory(
      rootSlug ? [rootSlug] : vendorCategories,
      directoryRows,
    );
    setCatCreateBusy(true);
    try {
      const row = await apiFetch<CategoryPublicApiRow>("/api/categories", {
        method: "POST",
        body: JSON.stringify({ label: trimmed, parentSlug }),
      });
      upsertRow(row);
      setSelectedSlug(row.slug);
      toast(
        shopArea
          ? `Category “${row.label}” is ready. Finish the listing and publish.`
          : `Category “${row.label}” is ready. Set shop area, then publish.`,
      );
      return true;
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.body.error === "too_many_requests") {
          toast("Too many new categories today. Try again tomorrow.");
          return false;
        }
        if (err.body.error === "category_hidden") {
          toast("That category name exists but is not available.");
          return false;
        }
        if (err.status === 401) {
          toast("Sign in again to add a category.");
          return false;
        }
        if (err.status === 400) {
          toast("That category name is not allowed. Try another.");
          return false;
        }
      }
      toast("Could not create that category. Try a different name.");
      return false;
    } finally {
      setCatCreateBusy(false);
    }
  };

  const resetCreateForm = () => {
    setTitle("");
    setDescription("");
    setPrice("");
    setStock("");
    setPhotos(Array.from({ length: PHOTO_SLOTS }, () => null));
  };

  const onListingImage = async (file: File | undefined, slot: number) => {
    if (!file || imageBusy) return;
    setImageBusy(true);
    try {
      const dataUrl = await resizeImageFile(file, 960, MAX_IMAGE_BYTES);
      setPhotos((prev) => {
        const next = [...prev];
        next[slot] = dataUrl;
        return next;
      });
    } catch (err) {
      const code = err instanceof Error ? err.message : "";
      if (code === "type") {
        toast("Choose a JPG, PNG, or WebP image.");
      } else if (code === "size") {
        toast("Image is too large. Max 5 MB.");
      } else {
        toast("Couldn't read that image. Try another.");
      }
    } finally {
      setImageBusy(false);
    }
  };

  const need = (msg: string, el?: HTMLElement | null) => {
    toast(msg);
    el?.focus();
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  const publish = async (ev: FormEvent) => {
    ev.preventDefault();
    if (busy) return;
    if (!shopArea) {
      need("Shop area is required. Set it on your profile above before publishing.");
      return;
    }
    if (!selectedSlug) {
      need("Pick a subcategory before publishing.");
      return;
    }

    const trimmedTitle = title.trim();
    if (trimmedTitle.length < 2) {
      need("Title is required (at least 2 characters).", titleInputRef.current);
      return;
    }

    const priceNum = Number.parseInt(price.replace(/\D/g, ""), 10);
    if (!Number.isFinite(priceNum) || priceNum < 0) {
      need("Price is required. Enter an amount in KES.", priceInputRef.current);
      return;
    }

    const mode = listingModeForSlug(selectedSlug, directoryRows);
    let stockVal: number | null | undefined;
    if (mode === "shop") {
      const raw = stock.trim();
      if (raw === "") {
        stockVal = null;
      } else {
        const n = Number.parseInt(raw, 10);
        if (!Number.isFinite(n) || n < 0) {
          toast("Stock must be a whole number or left empty.");
          return;
        }
        stockVal = n;
      }
    }

    const filled = photos.filter((p): p is string => Boolean(p));
    const body: Record<string, unknown> = {
      vendorId,
      category: selectedSlug,
      title: trimmedTitle,
      description: description.trim(),
      emoji: mode === "shop" ? "🛍️" : "🔧",
      price: priceNum,
    };
    if (mode === "shop" && stockVal !== undefined) {
      body.stock = stockVal;
    }
    if (filled[0]) {
      body.imageDataUrl = filled[0];
    }
    if (filled.length > 1) {
      body.galleryDataUrls = filled.slice(1);
    }

    setBusy(true);
    try {
      await fetchFn(createPath, {
        method: "POST",
        body: JSON.stringify(body),
      });
      toast("Listing published.");
      resetCreateForm();
      onPublished?.();
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.body.error === "area_required") {
          toast("Set your shop area on the profile first.");
          return;
        }
        if (err.body.error === "too_many_products") {
          toast("You have reached the listing limit. Remove old items first.");
          return;
        }
        if (err.body.error === "no_approved_vendor") {
          toast("Your vendor profile must be approved before publishing.");
          return;
        }
        if (err.body.error === "invalid_image") {
          toast("That photo could not be used. Pick another image.");
          return;
        }
        if (err.body.error === "image_upload_failed") {
          toast("Photo upload failed. Try again in a moment.");
          return;
        }
      }
      toast("Could not publish. Check the fields and try again.");
    } finally {
      setBusy(false);
    }
  };

  const selectedRoot = mainCategories.find((r) => r.slug === rootSlug);

  if (!mainCategories.length) {
    return (
      <div className="card">
        <div className="t">Publish a Listing</div>
        <div className="m">
          Categories could not be loaded. Refresh the page and try again.
        </div>
      </div>
    );
  }

  return (
    <form
      className="card vendor-listing-form"
      onSubmit={publish}
      data-shop-sections={shopSections.join(",")}
    >
      <div className="vendor-listing-form-hd">
        <div>
          <div className="t">Publish a Listing</div>
          <div className="m">
            {shopArea ? (
              <>
                Visible to buyers in{" "}
                <strong className="listing-area-badge">{shopArea}</strong> & Nakuru
              </>
            ) : (
              "Set your shop area above. You can fill this form now; publishing stays locked until the area is set."
            )}
          </div>
        </div>
        <button
          type="button"
          className="vendor-listing-clear"
          disabled={busy}
          onClick={resetCreateForm}
        >
          Clear
        </button>
      </div>

      <div className="listing-photos">
        <div className="listing-photos-hd">
          <label>
            Product Photos <span className="req">*</span>
          </label>
          <span>Up to 4 photos</span>
        </div>
        <input
          ref={imageInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          hidden
          disabled={busy || imageBusy}
          onChange={(e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            void onListingImage(f, photoSlotRef.current);
          }}
        />
        <div className="listing-photo-grid">
          {photos.map((src, i) => (
            <button
              key={i}
              type="button"
              className={`listing-photo-slot${i === 0 ? " is-main" : ""}${src ? " has-img" : ""}`}
              disabled={busy || imageBusy}
              onClick={() => {
                if (src) {
                  setPhotos((prev) => {
                    const next = [...prev];
                    next[i] = null;
                    return next;
                  });
                  return;
                }
                photoSlotRef.current = i;
                imageInputRef.current?.click();
              }}
            >
              {src ? (
                <>
                  <img src={src} alt={i === 0 ? "Main photo" : `Photo ${i + 1}`} />
                  <span className="listing-photo-remove" aria-hidden>
                    <IconX size={12} />
                  </span>
                  {i === 0 ? <span className="listing-photo-main-tag">Main</span> : null}
                </>
              ) : i === 0 ? (
                <>
                  <IconPlus size={20} />
                  <span>Main Photo</span>
                </>
              ) : (
                <>
                  <IconCamera size={16} />
                  <span>+ Add</span>
                </>
              )}
            </button>
          ))}
        </div>
        <p className="listing-photos-hint">
          {imageBusy
            ? "Processing photo…"
            : "Tap a slot to add or remove • JPG, PNG or WebP (Max 5MB)"}
        </p>
      </div>

      <label htmlFor="vp-listing-root">Category</label>
      <SearchableCategorySelect
        id="vp-listing-root"
        value={rootSlug ?? ""}
        disabled={busy}
        officialOptions={mainCategories}
        communityOptions={[]}
        createBusy={catCreateBusy}
        hideGroupHeaders
        placeholder="Scroll or type to create"
        onCreateCustom={createCustomCategory}
        onChange={(slug) => {
          setRootSlug(slug || null);
        }}
      />

      <label htmlFor="vp-listing-cat">
        Subcategory
        {selectedRoot ? (
          <span className="listing-subcat-hint"> in {selectedRoot.label}</span>
        ) : null}
      </label>
      <SearchableCategorySelect
        id="vp-listing-cat"
        value={selectedSlug ?? preferredDefault ?? ""}
        disabled={busy || !rootSlug}
        officialOptions={officialOptions}
        communityOptions={communityOptions}
        createBusy={catCreateBusy}
        hideGroupHeaders
        placeholder="Search or add subcategory"
        onCreateCustom={createCustomCategory}
        onChange={(slug) => {
          setSelectedSlug(slug || null);
        }}
      />

      <label htmlFor="vp-title">Product Title</label>
      <input
        ref={titleInputRef}
        id="vp-title"
        type="text"
        name="listing-title"
        autoComplete="off"
        maxLength={80}
        placeholder="e.g., Dairy Lick High Phosphorus 10kg"
        value={title}
        disabled={busy}
        onChange={(e) => setTitle(e.target.value)}
      />

      <div className="listing-price-row">
        <div>
          <label htmlFor="vp-price">Price (KES)</label>
          <input
            ref={priceInputRef}
            id="vp-price"
            inputMode="numeric"
            placeholder="2,500"
            value={price}
            disabled={busy}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        {selectedListingMode === "shop" ? (
          <div>
            <label htmlFor="vp-stock">Stock Qty</label>
            <input
              id="vp-stock"
              inputMode="numeric"
              placeholder="Unlimited"
              value={stock}
              disabled={busy}
              onChange={(e) => setStock(e.target.value)}
            />
          </div>
        ) : null}
      </div>

      <label htmlFor="vp-desc">Description (Optional)</label>
      <textarea
        id="vp-desc"
        name="listing-description"
        maxLength={500}
        rows={4}
        placeholder="Include weight, sizes, brand, condition, or delivery notes…"
        value={description}
        disabled={busy}
        onChange={(e) => setDescription(e.target.value)}
        aria-describedby="vp-desc-hint"
      />
      <div className="m listing-desc-count" id="vp-desc-hint">
        {description.length}/500
      </div>

      <button
        type="submit"
        className="btn full vendor-listing-form-submit"
        disabled={busy}
      >
        {busy ? "Publishing…" : "Publish Listing"}
      </button>
    </form>
  );
}
