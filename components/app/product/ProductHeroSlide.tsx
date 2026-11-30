import Image from "next/image";
import {
  CategoryIcon,
  type CategoryIconKey,
} from "@/lib/nakuru/category-icons";
import {
  isOptimizablePhotoUrl,
  LISTING_BLUR_DATA_URL,
  productImageSizes,
} from "@/lib/nakuru/listing-image";

type Props = {
  title: string;
  src: string | null;
  containHero?: boolean;
  icon: CategoryIconKey;
};

export function ProductHeroSlide({ title, src, containHero, icon }: Props) {
  if (!src) {
    return (
      <span className="pim-fallback" aria-hidden>
        <CategoryIcon icon={icon} size={48} />
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt={title}
      fill
      sizes={productImageSizes("hero")}
      priority
      fetchPriority="high"
      placeholder="blur"
      blurDataURL={LISTING_BLUR_DATA_URL}
      unoptimized={!isOptimizablePhotoUrl(src)}
      className={
        containHero ? "pd-gallery-img pd-gallery-img--contain" : "pd-gallery-img"
      }
    />
  );
}
