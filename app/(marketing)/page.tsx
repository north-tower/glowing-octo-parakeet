import { HubLandingPage } from "@/components/landing/hub/HubLandingPage";
import { getHubLandingListings } from "@/lib/server/hub-landing";

export default async function Home() {
  const listings = await getHubLandingListings();
  return <HubLandingPage listings={listings} />;
}
