# Marketplace POS cross-sell — design spec

**Status:** Approved  
**Date:** 2026-12-30  
**Repo:** Hub (`C:\Users\mhki\hub`)

## 1. Summary

NakuruHub POS is a **separate product** from the marketplace. Hub lists and chats; POS is the till (cash, M-Pesa, credit). No catalogue sync, no shared login, no till inside `/app`.

Pitch stays on `/pos`. The marketplace **points** there: a quiet home promo (shoppers + sellers) and a clear seller path (account + approved shop workspace).

## 2. Locked decisions

| Topic | Decision |
|---|---|
| Relationship | Sibling products, not synced |
| Name on Hub | **NakuruHub POS** |
| Pitch page | Existing `/pos` (honesty pass) |
| Try the till | `NEXT_PUBLIC_POS_URL`, new tab |
| Home | Dismissible promo → `/pos` |
| Account | Signed-in selling row → `/pos` (same tab) |
| Vendor workspace | Approved shops only; card above tools |
| Out of scope | SSO, listing badges, stock sync, staff UI, POS repo restyle |

## 3. Surfaces

### Home

Reuse `sell-promo` layout. Show whenever not dismissed (signed in or out). localStorage, 14-day hide like the sell card. CTA → `/pos`.

Copy: title NakuruHub POS; sub “Till for the counter — cash, M-Pesa, credit. Separate from this marketplace.”; CTA See NakuruHub POS.

### Account

Signed-in only. Selling section, after My shop / Sell / application rows. Action `acc:pos` navigates with `router.push("/pos")` — never `ACCOUNT_ROW` (that would set `acc` to an invalid view).

### Approved vendor workspace

Card: POS does not sync this stock. Try the till (outbound) + How it works (`/pos`).

### `/pos` and landing band

Drop “same stock” / live “one shop” claims. Hub = listings and WhatsApp; POS = separate till.

## 4. Testing

- `accountMenuRows` includes `acc:pos` when signed in.
- POS promo dismiss helper unit test.
- Marketing metadata/copy no longer claims same stock.
