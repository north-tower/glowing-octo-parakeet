"use client";

import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Bi } from "@/components/landing/Bi";
import { HubSaveButton } from "@/components/landing/hub/HubSaveButton";
import {
  hubCardBadge,
  type HubLandingListing,
} from "@/lib/landing/hub-landing";
import { isOptimizablePhotoUrl } from "@/lib/nakuru/listing-image";

type Props = {
  listing: HubLandingListing;
  priority?: boolean;
};

export function HubListingCard({ listing, priority = false }: Props) {
  const badge = hubCardBadge(listing);

  return (
    <article className="hh-card">
      <Link className="hh-card-media" href={listing.href}>
        {listing.imageUrl ? (
          <Image
            src={listing.imageUrl}
            alt={listing.title}
            fill
            sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 25vw"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            unoptimized={!isOptimizablePhotoUrl(listing.imageUrl)}
          />
        ) : (
          <span className="hh-card-fallback">{listing.categoryLabel}</span>
        )}
        <span className="hh-card-badge">
          <Bi en={badge.en} sw={badge.sw} />
        </span>
      </Link>
      <HubSaveButton listingId={listing.id} title={listing.title} />
      <div className="hh-card-body">
        <p className="hh-card-loc">
          <MapPin size={13} strokeWidth={1.75} aria-hidden />
          {listing.location}
        </p>
        <h3>
          <Link href={listing.href}>{listing.title}</Link>
        </h3>
        <p className="hh-card-price">{listing.priceLabel}</p>
        <div className="hh-card-foot">
          <span>{listing.seller}</span>
        </div>
      </div>
    </article>
  );
}
