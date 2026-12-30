import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { StaffVendorWorkspace } from "@/components/staff/StaffVendorWorkspace";

export const metadata: Metadata = {
  title: "Vendor",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return [{ id: "_" }];
}

async function RuntimeMarker() {
  await connection();
  return null;
}

export default function StaffVendorWorkspacePage() {
  return (
    <>
      <Suspense fallback={null}>
        <RuntimeMarker />
      </Suspense>
      <StaffVendorWorkspace />
    </>
  );
}
