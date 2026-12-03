import ResourceDownloadFallback from './ResourceDownloadFallback';
export const requestStates=['success','error','existing','expired'] as const;
export type RequestState=typeof requestStates[number];
export default function ResourceRequestResult({zh,state}:{zh:boolean;state:RequestState}) {
 const base=(zh?'/zh':'')+'/resources/events/hangzhou/2026';
 const copy={
 success:{title:zh?'请查收确认与资料邮件。':'Check your inbox for confirmation and resources.',lead:zh?'如果你刚刚提交了领取表单，请按照 Buttondown 的提示完成邮箱确认，再查收杭州站课件邮件。':'If you have just submitted the request form, follow Buttondown’s instructions to confirm your email, then look for the Hangzhou slide collection email.'},
 error:{title:zh?'提交遇到问题？':'Having trouble submitting?',lead:zh?'请返回表单核对填写信息，并按照 Buttondown 的提示重试。':'Return to the form, check your details and follow Buttondown’s instructions to try again.'},
 existing:{title:zh?'已经订阅过 Newsletter？':'Already subscribed to the newsletter?',lead:zh?'请先检查已有资料邮件。如需再次申请，可返回领取表单；订阅状态以 Buttondown 显示为准。':'Check for an existing resource email. You can return to the form to request the collection; Buttondown displays your subscription status.'},
 expired:{title:zh?'邮件中的链接无法打开？':'Can’t open the link in your email?',lead:zh?'可以返回活动资料页重新领取，或使用下方的备用下载入口。':'Return to the resource page to request the collection again, or use the fallback download below.'}
 }[state];
 return <div className="resource-result"><p className="eyebrow">HANGZHOU · 2026.11.28</p><h1>{copy.title}</h1><p className="hero-copy">{copy.lead}</p><div className="resource-result-file"><strong>{zh?'杭州站 · 完整演讲课件':'Hangzhou · Complete slide collection'}</strong><span>PDF · 130 {zh?'页 · 约 17 MB · 中文':'pages · Approx. 17 MB · Chinese'}</span></div><ol className="resource-next-steps"><li>{zh?'检查是否收到 Buttondown 的订阅确认邮件，并按提示确认。':'Check for a Buttondown subscription confirmation email and confirm if requested.'}</li><li>{zh?'查收 Agentic Data Stack 的资料邮件，通过邮件中的链接下载 PDF。':'Look for the Agentic Data Stack resource email and download the PDF using its link.'}</li></ol><a className="button button-outline" href={base}>{zh?'返回领取表单':'Return to request form'}</a><ResourceDownloadFallback zh={zh}/><p><a className="text-link" href={(zh?'/zh':'')+'/events/hangzhou/2026#recap'}>{zh?'继续阅读杭州站回顾':'Continue reading the Hangzhou recap'}</a></p></div>;
}
