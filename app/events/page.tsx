import { Events } from "@/components/community/Pages";
import { communityPageMetadata } from "@/lib/community-page-metadata";

export const metadata = communityPageMetadata("/events", "en");

export default function Page() {
  return <Events locale="en" />;
}
