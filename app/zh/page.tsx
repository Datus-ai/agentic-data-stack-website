import { Home } from "@/components/community/Pages";
import { communityPageMetadata } from "@/lib/community-page-metadata";

export const metadata = communityPageMetadata("/", "zh");

export default function Page() {
  return <Home locale="zh" />;
}
