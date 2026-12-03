import StackHub from '@/components/discovery/StackHub';
import {pageMetadata} from '@/lib/community';
export const metadata=pageMetadata({en:'Learning Resources, Slides & Recordings',zh:'学习资源、演讲资料与视频回放'},{en:'Learn to build data agents with meetup slides, video recordings and practical guides covering semantic layers, agent memory, evaluation and observability.',zh:'查找 Data Agent 与数据基础设施的演讲 PPT、视频回放、实践指南，按语义层、Agent Memory、评估验证与可观测性等内容标签浏览。'},'/resources','en');
export default function Page(){return <StackHub kind="resources" locale="en"/>}
