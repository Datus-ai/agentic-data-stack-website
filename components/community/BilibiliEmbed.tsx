export default function BilibiliEmbed({bvid,cid,aid,title,locale='zh'}:{bvid:string;cid?:string;aid?:string;title:string;locale?:'zh'|'en'}) {
 const query=new URLSearchParams({isOutside:'true',bvid,p:'1',autoplay:'0',...(cid?{cid}:{}),...(aid?{aid}:{})});
 return <div className="talk-recording"><div className="bilibili-player"><iframe src={`https://player.bilibili.com/player.html?${query}`} title={title} loading="lazy" allow="fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div><p><a className="text-link" href={`https://www.bilibili.com/video/${bvid}/`} target="_blank" rel="noopener noreferrer">{locale==='zh'?'在哔哩哔哩打开':'Watch on Bilibili'}</a></p></div>;
}
