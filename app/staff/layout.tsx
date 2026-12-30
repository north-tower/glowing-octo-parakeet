import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import StaffBody from "@/app/staff/StaffBody";
import { StaffAuthShell } from "@/components/staff/StaffAuthShell";

export const metadata: Metadata = {
  title: "Operations",
  robots: { index: false, follow: false },
};

/**
 * On dynamic staff routes such as /staff/vendors/[id], Next.js defers the
 * root metadata (canonical and og:url) until request time and fails the build
 * unless some body content is dynamic too. This marker must sit outside
 * StaffAuthShell, which does not render its children during prerendering.
 */
async function RuntimeMarker() {
  await connection();
  return null;
}

export default function StaffLayout({ children }: LayoutProps<"/staff">) {
  return (
    <StaffBody>
      <Suspense fallback={null}>
        <RuntimeMarker />
      </Suspense>
      <StaffAuthShell>{children}</StaffAuthShell>
    </StaffBody>
  );
}
