import {buildToolFeed,toolFeedFiles} from '@/lib/tool-feeds';
export const dynamic='force-static';
export const dynamicParams=false;
export function generateStaticParams(){return toolFeedFiles();}
export async function GET(_request:Request,{params}:{params:Promise<{file:string}>}) {
  const {file}=await params;
  const xml=buildToolFeed(file,'en');
  return xml===null?new Response('Not found',{status:404}):new Response(xml,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}});
}
