import { Events } from "@/components/community/Pages";
import { communityPageMetadata } from "@/lib/community-page-metadata";

export const metadata = communityPageMetadata("/events", "zh");

export default function Page() {
  return <Events locale="zh" />;
}
