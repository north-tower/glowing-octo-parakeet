"use client";

import { useMemo, useState } from "react";
import { Bi } from "@/components/landing/Bi";
import { formatKES } from "@/lib/nakuru/format";
import { posPageUrl } from "@/lib/seo/pos-url";

type TradeId = "retail" | "wines-and-spirits" | "restaurant";
type PayId = "cash" | "mpesa" | "credit";

const TRADES: {
  id: TradeId;
  path: string;
  en: string;
  sw: string;
  skus: { name: { en: string; sw: string }; price: number }[];
}[] = [
  {
    id: "retail",
    path: "/retail",
    en: "Retail",
    sw: "Duka",
    skus: [
      { name: { en: "Brookside milk 500ml", sw: "Maziwa Brookside 500ml" }, price: 70 },
      { name: { en: "Bread", sw: "Mkate" }, price: 75 },
      { name: { en: "Soda 500ml", sw: "Soda 500ml" }, price: 60 },
    ],
  },
  {
    id: "wines-and-spirits",
    path: "/wines-and-spirits",
    en: "Wines",
    sw: "Vinywaji",
    skus: [
      { name: { en: "Tusker 500ml", sw: "Tusker 500ml" }, price: 250 },
      { name: { en: "Gilbey’s tot", sw: "Gilbey’s tot" }, price: 200 },
      { name: { en: "Wine glass", sw: "Divai" }, price: 450 },
    ],
  },
  {
    id: "restaurant",
    path: "/restaurant",
    en: "Restaurant",
    sw: "Mgahawa",
    skus: [
      { name: { en: "Nyama choma plate", sw: "Nyama choma" }, price: 650 },
      { name: { en: "Chapati", sw: "Chapati" }, price: 50 },
      { name: { en: "Chai", sw: "Chai" }, price: 40 },
    ],
  },
];

const PAYS: { id: PayId; en: string; sw: string }[] = [
  { id: "cash", en: "Cash", sw: "Pesa" },
  { id: "mpesa", en: "M-Pesa", sw: "M-Pesa" },
  { id: "credit", en: "Credit", sw: "Deni" },
];

export function PosGhostTill() {
  const [tradeId, setTradeId] = useState<TradeId>("retail");
  const [payId, setPayId] = useState<PayId>("mpesa");
  const [skuIndex, setSkuIndex] = useState(0);
  const [sales, setSales] = useState(0);
  const [count, setCount] = useState(0);
  const [last, setLast] = useState<string | null>(null);

  const trade = TRADES.find((t) => t.id === tradeId) ?? TRADES[0];
  const sku = trade.skus[skuIndex] ?? trade.skus[0];
  const tradeHref = posPageUrl(trade.path);

  const payLabel = useMemo(
    () => PAYS.find((p) => p.id === payId) ?? PAYS[1],
    [payId],
  );

  function selectTrade(id: TradeId) {
    setTradeId(id);
    setSkuIndex(0);
  }

  function ringSale() {
    setSales((n) => n + sku.price);
    setCount((n) => n + 1);
    setLast(`${sku.name.en} · ${formatKES(sku.price)} · ${payLabel.en}`);
  }

  return (
    <div className="ghost-till" id="sample-till">
      <p className="ghost-till-kicker">
        <Bi en="Sample counter — not the live till" sw="Kaunta ya mfano — si till halisi" />
      </p>
      <div className="ghost-till-trades" role="tablist" aria-label="Trade">
        {TRADES.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === tradeId}
            className={t.id === tradeId ? "chip on" : "chip"}
            onClick={() => selectTrade(t.id)}
          >
            <Bi en={t.en} sw={t.sw} />
          </button>
        ))}
      </div>
      {tradeHref ? (
        <p className="ghost-till-out">
          <a href={tradeHref} rel="noopener noreferrer">
            <Bi
              en={`POS for ${trade.en.toLowerCase()} shops`}
              sw={`POS ya ${trade.sw.toLowerCase()}`}
            />
          </a>
        </p>
      ) : null}

      <ul className="ghost-till-skus">
        {trade.skus.map((row, i) => (
          <li key={row.name.en}>
            <button
              type="button"
              className={i === skuIndex ? "ghost-till-sku is-on" : "ghost-till-sku"}
              onClick={() => setSkuIndex(i)}
            >
              <span>
                <Bi en={row.name.en} sw={row.name.sw} />
              </span>
              <span className="mock-price">{formatKES(row.price)}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mock-payments ghost-till-pay">
        {PAYS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={p.id === payId ? "mock-pay is-selected" : "mock-pay"}
            onClick={() => setPayId(p.id)}
          >
            <span className="mock-pay-radio" aria-hidden="true" />
            <span className="mock-pay-title">
              <Bi en={p.en} sw={p.sw} />
            </span>
          </button>
        ))}
      </div>

      <button type="button" className="mock-place-order ghost-till-ring" onClick={ringSale}>
        <Bi en={`Ring ${formatKES(sku.price)}`} sw={`Rekodi ${formatKES(sku.price)}`} />
      </button>

      <dl className="mock-summary ghost-till-day">
        <div className="mock-summary-row">
          <dt>
            <Bi en="Today" sw="Leo" />
          </dt>
          <dd>{formatKES(sales)}</dd>
        </div>
        <div className="mock-summary-row">
          <dt>
            <Bi en="Sales" sw="Mauzo" />
          </dt>
          <dd>{count}</dd>
        </div>
      </dl>
      {last ? (
        <p className="ghost-till-last">
          <Bi en={`Last: ${last}`} sw={`Mwisho: ${last}`} />
        </p>
      ) : (
        <p className="ghost-till-last mut">
          <Bi en="Ring a sale to see today’s totals." sw="Rekodi mauzo uone jumla ya leo." />
        </p>
      )}
    </div>
  );
}
