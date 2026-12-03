import {notFound} from 'next/navigation';
import {Shell} from '@/components/community/Pages';
import ResourceRequestResult,{type RequestState} from '@/components/community/ResourceRequestResult';
export const dynamicParams=false;
export const metadata={title:'活动资料领取 | Agentic Data Stack',robots:{index:false,follow:false}};
export function generateStaticParams(){return ['success','error','existing','expired'].map(status=>({status}));}
export default async function Page({params}:{params:Promise<{status:string}>}){const {status}=await params;if(!['success','error','existing','expired'].includes(status))notFound();return <Shell locale="en"><div className="site-width resource-result-page"><ResourceRequestResult zh={false} state={status as RequestState}/></div></Shell>}
