import {notFound} from 'next/navigation';
import speakers from '@/content/speakers.json';
import SpeakerPage from '@/components/community/SpeakerPage';
import {pageMetadata} from '@/lib/community';
export const dynamicParams=false;
export function generateStaticParams(){return speakers.map(s=>({slug:s.slug}));}
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props){const {slug}=await params;const s=speakers.find(s=>s.slug===slug);return s?pageMetadata(s.name,s.role,`/speakers/${slug}`,'zh'):{};}
export default async function Page({params}:Props){const {slug}=await params;if(!speakers.some(s=>s.slug===slug))notFound();return <SpeakerPage slug={slug} locale="zh"/>}
