import {Fragment} from 'react';
import BilibiliEmbed from './BilibiliEmbed';
import RecapInlineLinks from './RecapInlineLinks';
import SpeakerMention from './SpeakerMention';
import {eventDate,eventTime,type CommunityEvent} from '@/lib/events';
import { localPath, text, type Locale } from '@/lib/community';
export const eventResourcePath = '/resources/events/hangzhou/2026';
export function EventResourceCard({locale,compact=false}:{locale:Locale;compact?:boolean}) {
 const zh=locale==='zh';
 if(compact)return <div className="event-resource-entry resource-pill-entry"><a className="hero-notice resource-pill" href={localPath(eventResourcePath,locale)}><span className="hero-notice-tag">{zh?'活动资料':'EVENT SLIDES'}</span><span>{zh?'杭州站 · 完整演讲课件 PDF · 中文':'Hangzhou · Complete slide collection PDF · Chinese'}</span></a></div>;
 return <section className="site-section event-resource-entry"><div className="site-width"><a className="recap-resource-card" href={localPath(eventResourcePath,locale)}><div><p className="eyebrow">{zh?'2026年11月28日 · 活动课件 · PDF':'November 28, 2026 · Event slides · PDF'}</p><h2>{zh?'杭州站完整演讲资料':'Hangzhou meetup slide collection'}</h2><span className="content-language">{zh?'语言：中文':'Language: Chinese'}</span><p>{zh?'六场技术分享，一份完整课件。填写信息即可申请领取，Newsletter 订阅为选填项。':'Six technical sessions in one complete PDF. Provide your details to request the collection. Newsletter signup is optional.'}</p></div><span className="button">{zh?'获取本场资料':'Get event resources'}</span></a></div></section>;
}
export function EventHeroPhoto({event,locale}:{event:CommunityEvent;locale:Locale}) {
 const photo=event.recap?.photos[0];
 return photo ? <img className="event-hero-photo" src={photo.src} alt={text(photo.alt,locale)} width="1800" height="1350" fetchPriority="high"/> : null;
}
export function EventArchiveAgenda({event,locale}:{event:CommunityEvent;locale:Locale}) {
 const zh=locale==='zh';
 return <section className="site-section section-surface event-archive-agenda" id="agenda"><div className="site-width archive-agenda-width"><h2>{zh?'活动议程':'Event agenda'}</h2><dl className="archive-facts">{[[zh?'日期':'Date',eventDate(event,locale)],[zh?'时间':'Time',eventTime(event)],[zh?'地点':'Venue',text(event.venue,locale)],[zh?'语言':'Language',text(event.language,locale)]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><ol className="agenda">{event.agenda.map((a,i)=><li className="agenda-item" key={i}><time>{a.time}</time><div className="agenda-body"><h3>{text(a.title,locale)}</h3>{text(a.speaker,locale)&&<p><SpeakerMention locale={locale}>{text(a.speaker,locale)}</SpeakerMention></p>}</div></li>)}</ol></div></section>;
}
export function EventRecapContent({event,locale}:{event:CommunityEvent;locale:Locale}) {
 const r=event.recap;if(!r)return null;const zh=locale==='zh';
 const article = !zh && r.article?.en ? {...r.article, ...r.article.en} : r.article;
 const summaryParagraphs=text(r.summary,locale).split('\n');
 const articlePrefix=(section:number,paragraph:number)=>summaryParagraphs.join('\n')+'\n'+(article?.sections.flatMap((s,i)=>i<section?s.paragraphs:i===section?s.paragraphs.slice(0,paragraph):[])||[]).join('\n');
 return <div className="event-recap-content" id="recap"><section className="site-section"><div className="site-width"><div className="recap-intro"><div><p className="eyebrow">{zh?'活动回顾':'EVENT RECAP'}</p><h2>{zh?"杭州站回顾":"Meetup recap"}</h2>{r.article&&<p className="recap-byline"><SpeakerMention locale={locale}>{zh?`${r.article.author} · ${r.article.role}`:"Harrison Zhao · Founder, Datus.AI"}</SpeakerMention></p>}{summaryParagraphs.map((p,i)=><p key={i}><RecapInlineLinks locale={locale} precedingText={summaryParagraphs.slice(0,i).join('\n')}>{p}</RecapInlineLinks></p>)}</div><div className="event-recording" id="recording"><BilibiliEmbed bvid="BV1uv1azBE2r" aid="117709970872893" cid="44072370372" title={zh?'Agentic Data Stack 杭州 Meetup 回放':'Agentic Data Stack Hangzhou meetup recording'} locale={locale}/></div></div>{article&&<article className="recap-longform"><figure className="recap-group-photo"><EventHeroPhoto event={event} locale={locale}/></figure><blockquote>{article.quote}</blockquote><nav aria-label={zh?"本文目录":"Article contents"} className="recap-contents"><strong>{zh?"本文看点":"In this recap"}</strong><ul>{article.sections.map((s,i)=><li key={i}><a href={`#recap-topic-${i+1}`}>{s.title}</a></li>)}</ul></nav><p className="recap-media-hint">{zh?"图示可放大查看。":"Select a diagram to view it full size."}</p>{article.sections.map((s,i)=><section id={`recap-topic-${i+1}`} key={i}><h2>{s.title}</h2>{s.paragraphs.map((p,j)=><Fragment key={j}><p><RecapInlineLinks locale={locale} precedingText={articlePrefix(i,j)}>{p}</RecapInlineLinks></p>{s.figures?.filter(f=>f.afterParagraph===j).map(f=><figure className="recap-slide-figure" key={f.src}><a href={f.src} target="_blank" rel="noopener noreferrer" aria-label={`${text(f.caption,locale)} · ${zh?'查看大图':'View full-size image'}`}><img src={f.src} alt={text(f.caption,locale)} width={f.width} height={f.height} loading="lazy" decoding="async"/></a><figcaption>{text(f.caption,locale)}</figcaption></figure>)}</Fragment>)}</section>)}</article>}</div></section><EventArchiveAgenda event={event} locale={locale}/><EventResourceCard locale={locale}/></div>;
}
