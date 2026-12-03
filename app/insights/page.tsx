import StackHub from '@/components/discovery/StackHub';
import {pageMetadata} from '@/lib/community';
export const metadata=pageMetadata({en:'Data Agent News & Insights',zh:'Data Agent 动态与技术洞察'},{en:'Explore data agent news, open-source developments and technical insights on semantic layers, ontology, business context and agent-ready infrastructure.',zh:'关注 Data Agent、语义层、本体、业务上下文与 Agent-ready 数据基础设施的产品发布、开源进展和技术实践。'},'/insights','en');
export default function Page(){return <StackHub kind="insights" locale="en"/>}
