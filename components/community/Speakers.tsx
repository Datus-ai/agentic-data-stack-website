'use client';
import {useState} from 'react';
import speakers from '@/content/speakers.json';
import {localPath,type Locale} from '@/lib/community';

export default function Speakers({locale}:{locale:Locale}) {
 const zh=locale==='zh';const [paused,setPaused]=useState(false);
 return <section className="site-section home-speakers section-surface" id="speakers" aria-labelledby="speakers-title"><div className="site-width"><div className="section-heading-row"><div><h2 id="speakers-title">{zh?'社区讲者':'Our Speakers'}</h2><p className="section-intro">{zh?'来自真实系统的一线实践，汇聚不同技术方向的经验。':'Meet the practitioners sharing lessons from real systems and different corners of the data stack.'}</p></div><button type="button" className="button button-outline speakers-pause" aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?(zh?'继续滚动':'Resume scrolling'):(zh?'暂停滚动':'Pause scrolling')}</button></div></div><div className={`speakers-window${paused?' is-paused':''}`}><div className="speakers-track">{[0,1].map(copy=><ul className="speakers-list" key={copy} aria-hidden={copy===1?true:undefined}>{speakers.map((s)=><li key={s.slug}><a className="speaker-profile" tabIndex={copy===1?-1:0} href={localPath(`/speakers/${s.slug}`,locale)}><img className={s.scenePhoto?"speaker-scene":undefined} src={s.photo} alt={copy===0?(zh?s.name.zh:s.name.en):''} width="416" height="500" loading="lazy"/><div><h3>{zh?s.name.zh:s.name.en}</h3><p>{zh?s.role.zh:s.role.en}</p></div></a></li>)}</ul>)}</div></div></section>;
}
