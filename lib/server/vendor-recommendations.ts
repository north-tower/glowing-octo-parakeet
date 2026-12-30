import { audit } from "./audit";
import { db } from "./db";
import { ProductError } from "./products";

export type VendorRecommendationRow = {
  id: string;
  body: string;
  productId: string | null;
  createdAt: string;
  authorLabel: "Hub team";
};

function toIso(value: Date | string): string {
  return value instanceof Date ? value.toISOString() : String(value);
}

export async function listRecommendations(
  vendorId: string,
): Promise<VendorRecommendationRow[]> {
  const r = await db.q<{
    id: string;
    body: string;
    product_id: string | null;
    created_at: Date;
  }>(
    `select id, body, product_id, created_at
     from vendor_recommendations
     where vendor_id = $1
     order by created_at desc
     limit 100`,
    [vendorId],
  );
  return r.rows.map((row) => ({
    id: row.id,
    body: row.body,
    productId: row.product_id,
    createdAt: toIso(row.created_at),
    authorLabel: "Hub team" as const,
  }));
}

export async function createRecommendation(input: {
  vendorId: string;
  authorId: string;
  body: string;
  productId?: string;
  ip: string | null;
}): Promise<VendorRecommendationRow> {
  if (input.productId) {
    const p = await db.q<{ id: string }>(
      `select id from products where id = $1 and vendor_id = $2 limit 1`,
      [input.productId, input.vendorId],
    );
    if (!p.rows[0]) {
      throw new ProductError(404, "not_found");
    }
  }

  const inserted = (
    await db.q<{
      id: string;
      body: string;
      product_id: string | null;
      created_at: Date;
    }>(
      `insert into vendor_recommendations(vendor_id, author_id, product_id, body)
       values ($1, $2, $3, $4)
       returning id, body, product_id, created_at`,
      [
        input.vendorId,
        input.authorId,
        input.productId ?? null,
        input.body,
      ],
    )
  ).rows[0];

  await audit("vendor_recommendation", input.authorId, input.ip, {
    vendor: input.vendorId,
    product: input.productId ?? null,
  });

  return {
    id: inserted.id,
    body: inserted.body,
    productId: inserted.product_id,
    createdAt: toIso(inserted.created_at),
    authorLabel: "Hub team",
  };
}
