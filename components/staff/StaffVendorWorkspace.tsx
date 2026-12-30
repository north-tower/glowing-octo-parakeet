"use client";

import { ShopBannerUpload } from "@/components/app/vendor/ShopBannerUpload";
import { VendorEarningsPanel } from "@/components/app/vendor/VendorEarningsPanel";
import { VendorOrdersPanel } from "@/components/app/vendor/VendorOrdersPanel";
import { VendorProductForm } from "@/components/app/vendor/VendorProductForm";
import { VendorStockPanel } from "@/components/app/vendor/VendorStockPanel";
import { StaffRecommendationsPanel } from "@/components/staff/StaffRecommendationsPanel";
import { ApiError } from "@/lib/nakuru/api";
import { staffFetch } from "@/lib/nakuru/staff-api";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState, type FormEvent } from "react";

type ShopVendor = {
  id: string;
  name: string;
  categories: string[];
  status: string;
  verified: boolean;
  logo_url: string | null;
  banner_url: string | null;
  area: string | null;
  whatsapp: string | null;
  created_at: string;
};

type Workspace = {
  vendor: ShopVendor;
  products: unknown[];
  recommendationCount: number;
};

type TabId = "add" | "stock" | "orders" | "earn" | "reco";

const TABS: { id: TabId; label: string }[] = [
  { id: "add", label: "+ Add Listing" },
  { id: "stock", label: "Stock" },
  { id: "orders", label: "Orders" },
  { id: "earn", label: "Earnings" },
  { id: "reco", label: "Recommendations" },
];

function waHref(phone: string): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}`;
}

export function StaffVendorWorkspace() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [tab, setTab] = useState<TabId>("stock");
  const [stockTick, setStockTick] = useState(0);
  const [whatsapp, setWhatsapp] = useState("");
  const [waBusy, setWaBusy] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 4000);
  };

  const load = useCallback(async () => {
    if (!id) return;
    try {
      const data = await staffFetch<Workspace>(
        `/api/admin/vendors/${id}/workspace`,
      );
      setWorkspace(data);
      setWhatsapp(data.vendor.whatsapp ?? "");
      setError(null);
    } catch (err) {
      if (err instanceof ApiError && err.status === 403) {
        setError("Admin only.");
      } else if (err instanceof ApiError && err.body.error === "shop_not_live") {
        setError("This shop is not live yet.");
      } else if (err instanceof ApiError && err.status === 404) {
        setError("Shop not found.");
      } else {
        setError("Could not load shop workspace.");
      }
      setWorkspace(null);
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  const saveWhatsApp = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!id || waBusy) return;
    setWaBusy(true);
    try {
      const res = await staffFetch<{ vendor: ShopVendor }>(
        `/api/admin/vendors/${id}`,
        {
          method: "PATCH",
          body: JSON.stringify({ whatsapp: whatsapp.trim() }),
        },
      );
      setWorkspace((prev) =>
        prev ? { ...prev, vendor: res.vendor } : prev,
      );
      setWhatsapp(res.vendor.whatsapp ?? "");
      showToast(
        res.vendor.whatsapp ? "WhatsApp saved." : "WhatsApp number removed.",
      );
    } catch {
      showToast("Could not save WhatsApp.");
    } finally {
      setWaBusy(false);
    }
  };

  if (error && !workspace) {
    return (
      <>
        <p className="err">{error}</p>
        <Link href="/staff/vendors" className="btn s o">
          Back to vendors
        </Link>
      </>
    );
  }

  if (!workspace) {
    return <p className="m">Loading shop workspace…</p>;
  }

  const vendor = workspace.vendor;
  const patchPath = `/api/admin/vendors/${vendor.id}`;

  return (
    <>
      <div className="staff-viewing-bar">
        <div>
          <strong>Admin viewing {vendor.name}</strong>
          <div className="m">
            Same seller screens. Listing edits allowed. Orders and earnings are
            read-only.
          </div>
        </div>
        <Link href="/staff/vendors" className="btn s o">
          Exit
        </Link>
      </div>
      {toast ? <div className="warn">{toast}</div> : null}

      <div className="card" style={{ marginBottom: 12 }}>
        <div className="t">{vendor.name}</div>
        <div className="m">
          {vendor.area ?? "No shop area"}
          {vendor.whatsapp ? ` · ${vendor.whatsapp}` : ""}
        </div>
        {vendor.whatsapp ? (
          <a
            className="btn s"
            href={waHref(vendor.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginTop: 8, display: "inline-block" }}
          >
            Open WhatsApp
          </a>
        ) : (
          <p className="m">No WhatsApp on file</p>
        )}
        <ShopBannerUpload
          bannerUrl={vendor.banner_url}
          toast={showToast}
          fetchFn={staffFetch}
          patchPath={patchPath}
          onUploaded={(bannerUrl) =>
            setWorkspace((prev) =>
              prev
                ? {
                    ...prev,
                    vendor: { ...prev.vendor, banner_url: bannerUrl },
                  }
                : prev,
            )
          }
        />
        <form onSubmit={(ev) => void saveWhatsApp(ev)} style={{ marginTop: 12 }}>
          <label htmlFor="staff-shop-wa">WhatsApp</label>
          <div className="row">
            <input
              id="staff-shop-wa"
              value={whatsapp}
              maxLength={16}
              onChange={(e) => setWhatsapp(e.target.value)}
              disabled={waBusy}
            />
            <button type="submit" className="btn s" disabled={waBusy}>
              Save
            </button>
          </div>
        </form>
      </div>

      <nav className="shop-tabs" role="tablist" aria-label="Shop tools">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`shop-tab${tab === item.id ? " on" : ""}`}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {tab === "add" ? (
        <VendorProductForm
          vendorId={vendor.id}
          vendorCategories={vendor.categories}
          shopArea={vendor.area}
          toast={showToast}
          fetchFn={staffFetch}
          createPath={`/api/admin/vendors/${vendor.id}/products`}
          onPublished={() => setStockTick((n) => n + 1)}
        />
      ) : null}
      {tab === "stock" ? (
        <VendorStockPanel
          toast={showToast}
          reloadToken={stockTick}
          fetchFn={staffFetch}
          listPath={`/api/admin/vendors/${vendor.id}/products`}
          updatePath={(productId) =>
            `/api/admin/vendors/${vendor.id}/products/${productId}`
          }
          updateMethod="PATCH"
        />
      ) : null}
      {tab === "orders" ? (
        <VendorOrdersPanel
          toast={showToast}
          fetchFn={staffFetch}
          listPath={`/api/admin/vendors/${vendor.id}/orders`}
          readOnly
        />
      ) : null}
      {tab === "earn" ? (
        <VendorEarningsPanel
          fetchFn={staffFetch}
          path={`/api/admin/vendors/${vendor.id}/earnings`}
        />
      ) : null}
      {tab === "reco" ? (
        <StaffRecommendationsPanel vendorId={vendor.id} />
      ) : null}
    </>
  );
}
