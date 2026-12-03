import {Shell} from '@/components/community/Pages';
import BilibiliEmbed from '@/components/community/BilibiliEmbed';
export const metadata={title:'B站视频内嵌测试 | Agentic Data Stack',robots:{index:false,follow:false}};
export default function Page(){return <Shell locale="zh"><section className="page-hero site-width video-preview"><p className="eyebrow">本地测试</p><h1>演讲回放播放器预览</h1><p className="hero-copy">以下是你提供的测试视频，仅用于检查网站内嵌播放效果，不属于杭州站演讲回放。</p><BilibiliEmbed bvid="BV1Vrr8YQE6J" cid="27760987793" title="哔哩哔哩测试视频播放器"/><p>可检查播放、声音、全屏和手机端适配。如果播放器无法加载，可使用上面的链接到 B 站打开。</p></section></Shell>}
