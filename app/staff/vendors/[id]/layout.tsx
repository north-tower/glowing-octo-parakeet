import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";

async function RuntimeMarker() {
  await connection();
  return null;
}

export default function StaffVendorIdLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <RuntimeMarker />
      </Suspense>
      {children}
    </>
  );
}
