import {Fragment} from 'react';
import speakers from '@/content/speakers.json';
import {localPath,type Locale} from '@/lib/community';
const names=speakers.flatMap(s=>s.aliases.map(name=>({name,slug:s.slug}))).sort((a,b)=>b.name.length-a.name.length);
const pattern=new RegExp(`(${names.map(n=>n.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')})`,'g');
export default function SpeakerMention({children,locale}:{children:string;locale:Locale}) {
 return <>{children.split(pattern).map((part,i)=>{const person=names.find(n=>n.name===part);return person?<a className="speaker-mention" key={i} href={localPath(`/speakers/${person.slug}`,locale)}>{part}</a>:<Fragment key={i}>{part}</Fragment>})}</>;
}
