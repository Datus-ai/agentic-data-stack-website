import {Fragment} from 'react';
import SpeakerMention from './SpeakerMention';
import type {Locale} from '@/lib/community';

const destinations: Record<string,string> = {
 'Datus.AI':'https://datus.ai/',
 'DatusAI':'https://datus.ai/',
 'Datus':'https://datus.ai/',
 'NebulaGraph':'https://nebula-graph.io/',
 'StarRocks':'https://www.starrocks.io/',
 'Zilliz':'https://zilliz.com/',
 'Snowflake':'https://www.snowflake.com/',
 'Databricks':'https://www.databricks.com/',
 'Palantir':'https://www.palantir.com/',
 'Apache Ossie':'https://ossie.apache.org/',
 'Dosi':'https://dosi.datus.ai/',
 'memsearch':'https://github.com/zilliztech/memsearch',
 'Milvus':'https://milvus.io/',
 'CoALA':'https://arxiv.org/abs/2309.02427',
 'Business Ontology':'https://www.snowflake.com/en/blog/engineering/business-ontology-context/',
 'Genie Ontology':'https://docs.databricks.com/aws/en/genie/genie-ontology',
 'Palantir Ontology':'https://www.palantir.com/docs/foundry/ontology/overview',
 'MirrorShip':'https://www.mirrorship.cn/zh-CN/index',
 '镜舟科技':'https://www.mirrorship.cn/zh-CN/index',
 'Bonjour!':'https://bonjour.bio/',
 'Bonjour！':'https://bonjour.bio/',
 'Bonjour':'https://bonjour.bio/', 
};
const escapePattern=(value:string)=>value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const pattern=new RegExp(`(${Object.keys(destinations).sort((a,b)=>b.length-a.length).map(escapePattern).join('|')})`,'g');

export default function RecapInlineLinks({children,locale,precedingText=''}:{children:string;locale:Locale;precedingText?:string}) {
 const linked=new Set(Array.from(precedingText.matchAll(pattern),m=>destinations[m[0]]));
 return <>{children.split(pattern).map((part,i)=>{
  const href=destinations[part];
  if(href && !linked.has(href)) {
   linked.add(href);
   return <a className="recap-company-link" href={href} target="_blank" rel="noopener noreferrer" key={i}>{part}</a>;
  }
  return <Fragment key={i}><SpeakerMention locale={locale}>{part}</SpeakerMention></Fragment>;
 })}</>;
}
