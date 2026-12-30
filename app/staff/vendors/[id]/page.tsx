import { connection } from "next/server";
import { Suspense } from "react";
import { StaffVendorWorkspace } from "@/components/staff/StaffVendorWorkspace";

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
