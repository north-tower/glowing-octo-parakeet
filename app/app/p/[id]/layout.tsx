import "../../../nakuru/hub-landing.css";
import "../../../nakuru/product-detail.css";
import type { ReactNode } from "react";
import { ProductDetailFrame } from "@/components/app/product/ProductDetailFrame";

export default function ProductDetailLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <ProductDetailFrame>{children}</ProductDetailFrame>;
}
