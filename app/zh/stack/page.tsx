import StackCategories from '@/components/discovery/StackCategories';
import {pageMetadata} from '@/lib/community';
export const metadata=pageMetadata({en:'The Stack — By category',zh:'The Stack — 按分类'},{en:'Explore agent-ready data tools by category.',zh:'按技术分类探索 Agent-ready 数据工具。'},'/stack','zh');
export default function Page(){return <StackCategories locale="zh"/>}
