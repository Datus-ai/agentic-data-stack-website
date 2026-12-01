export default function BilibiliEmbed({bvid,cid,title}:{bvid:string;cid?:string;title:string}) {
 const query=new URLSearchParams({isOutside:'true',bvid,p:'1',autoplay:'0',...(cid?{cid}:{})});
 return <div className="talk-recording"><div className="bilibili-player"><iframe src={`https://player.bilibili.com/player.html?${query}`} title={title} loading="lazy" allow="fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div><p><a className="text-link" href={`https://www.bilibili.com/video/${bvid}/`} target="_blank" rel="noopener noreferrer">在哔哩哔哩打开</a></p></div>;
}
