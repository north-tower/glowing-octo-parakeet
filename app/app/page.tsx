import { Suspense } from "react";
import { AppShellLoading } from "@/components/app/loading/LoadingUi";
import { AppShellHydration } from "@/components/app/home/AppShellHydration";
import { HomeBootstrapProvider } from "@/components/app/HomeBootstrapProvider";
import { HomeFirstPaint } from "@/components/app/home/HomeFirstPaint";
import NakuruAppShell from "@/components/app/NakuruAppShell";
import { isDefaultAppHome } from "@/lib/nakuru/is-default-app-home";
import { getHomeBootstrap } from "@/lib/server/home-bootstrap";

export default async function NakuruAppPage({
  searchParams,
}: PageProps<"/app">) {
  const params = await searchParams;
  const bootstrap = await getHomeBootstrap();
  const showSnapshot = isDefaultAppHome(params);

  return (
    <HomeBootstrapProvider data={bootstrap}>
      {showSnapshot ? (
        <AppShellHydration snapshot={<HomeFirstPaint data={bootstrap} />}>
          <Suspense fallback={<AppShellLoading />}>
            <NakuruAppShell />
          </Suspense>
        </AppShellHydration>
      ) : (
        <Suspense fallback={<AppShellLoading />}>
          <NakuruAppShell />
        </Suspense>
      )}
    </HomeBootstrapProvider>
  );
}
