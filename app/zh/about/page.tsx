import { About } from "@/components/community/Pages";
import { communityPageMetadata } from "@/lib/community-page-metadata";

export const metadata = communityPageMetadata("/about", "zh");

export default function Page() {
  return <About locale="zh" />;
}
