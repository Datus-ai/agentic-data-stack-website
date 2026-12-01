import config from '@/content/resource-delivery.json';
export default function ResourceDownloadFallback({zh}:{zh:boolean}) {
 return <details className="resource-download-fallback"><summary>{zh?'一直收不到资料邮件？':'Still haven’t received the resource email?'}</summary><p>{zh?'请先检查垃圾邮件或推广邮件文件夹，并确认已完成邮箱确认。如果仍然收不到邮件，可以直接下载本场资料。':'Check your spam or promotions folder and complete email confirmation if requested. If the email still doesn’t arrive, you can download the collection here.'}</p><a className="button button-outline" href={config.downloadPath} download="Agentic-Data-Stack-Hangzhou-2026.pdf">{zh?'直接下载完整 PDF':'Download the complete PDF'}</a><p className="muted-copy">PDF · 130 {zh?'页 · 中文':'pages · Chinese'}</p></details>;
}
