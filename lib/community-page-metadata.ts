import { pageMetadata, type Locale, type Localized } from './community';

type CommunityPagePath = '/' | '/about' | '/events' | '/cfp';

// Both language routes use this page-specific copy instead of the shared
// community introduction, which remains available for visible page content.
const pages: Record<CommunityPagePath, { title: Localized; description: Localized }> = {
  '/': {
    title: { en: 'Data systems for the agentic era', zh: '共探 Agent 时代的数据技术栈' },
    description: {
      en: 'Explore the Agentic Data Stack: architecture, tools and practical guides connecting AI agents, business context and governed data infrastructure.',
      zh: '探索面向 AI Agent 的数据技术栈：从架构分层与工具目录，到业务上下文、受治理的数据基础设施及技术实践。',
    },
  },
  '/about': {
    title: { en: 'About the community', zh: '关于社区' },
    description: {
      en: 'Meet the open, vendor-neutral Agentic Data Stack community: who participates, what we explore, and how to contribute ideas and practical experience.',
      zh: '了解 Agentic Data Stack 开放、厂商中立的技术社区，认识参与者、交流主题与协作方式，参与经验分享和社区建设。',
    },
  },
  '/events': {
    title: { en: 'Community events', zh: '社区活动' },
    description: {
      en: 'Find Agentic Data Stack meetups and past events, with technical talks, agendas, recordings and shared lessons from data and AI practitioners.',
      zh: '查看 Agentic Data Stack 社区活动、近期聚会与过往回顾，获取技术分享议程、演讲回放和资料，交流数据与 AI 实践。',
    },
  },
  '/cfp': {
    title: { en: 'Call for Proposals', zh: '征集分享' },
    description: {
      en: 'Explore speaking opportunities at Agentic Data Stack meetups, with topic suggestions and guidance for sharing technical work and production lessons.',
      zh: '了解 Agentic Data Stack 技术分享征集的主题方向、讲者指南与参与方式，分享架构设计、生产经验和待解决的技术问题。',
    },
  },
};

export function communityPageMetadata(path: CommunityPagePath, locale: Locale) {
  const page = pages[path];
  return pageMetadata(page.title, page.description, path, locale);
}
