import StackHub from '@/components/discovery/StackHub';
import {pageMetadata} from '@/lib/community';
export const metadata=pageMetadata({en:'Tools & Open-Source Projects',zh:'工具目录与开源项目'},{en:'Discover AI agent and data infrastructure tools across the Agentic Data Stack. Compare semantic layers, memory, sandboxes and observability by category.',zh:'探索 Agentic Data Stack 工具目录：按技术分类和数据栈分层查找 AI Agent、语义层、数据基础设施、记忆、沙箱与可观测性工具及开源项目。'},'/agentic-data-tools','en');
export default function Page(){return <StackHub kind="ecosystem" locale="en"/>}
