import { Cfp } from "@/components/community/Pages";
import { communityPageMetadata } from "@/lib/community-page-metadata";

export const metadata = communityPageMetadata("/cfp", "zh");

export default function Page() {
  return <Cfp locale="zh" />;
}
