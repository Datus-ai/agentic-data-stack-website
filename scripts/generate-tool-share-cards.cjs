// Render source-controlled social preview PNGs; --check verifies catalog and asset freshness.
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..'),load=require('./lib/load-typescript.cjs')(root);
const {categories}=load(path.join(root,'lib/categories.ts'));
const {toolShareContent}=load(path.join(root,'lib/tool-sharing.ts'));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const hash=b=>createHash('sha256').update(b).digest('hex');
const output=path.join(root,'public/images/tool-profiles'),manifestPath=path.join(root,'content/tool-share-images.json');
const brand=fs.readFileSync(path.join(root,'scripts/designer-theme/brand/logo/ads-lockup-h.svg')).toString('base64');
const generatorHash=hash(fs.readFileSync(__filename));
function lines(text,maxUnits=75,maxLines=3){
 const tokens=text.match(/[\u2E80-\uFFFF]|[^\s\u2E80-\uFFFF]+\s*/g)||[];const rows=[];let current='',units=0;
 for(const token of tokens){const size=Array.from(token).reduce((sum,c)=>sum+(/[\u2E80-\uFFFF]/.test(c)?2:1),0);if(units+size>maxUnits&&current){rows.push(current.trim());current='';units=0;}current+=token;units+=size;}
 if(current)rows.push(current.trim());
 return rows.slice(0,maxLines).map((line,i)=>rows.length>maxLines&&i===maxLines-1?line.replace(/\s+\S*$/,'')+'…':line);
}
function svg(copy,logo,locale){
 const zh=locale==='zh';return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><style>text{font-family:Arial,"PingFang SC","Noto Sans CJK SC",sans-serif;fill:#132B38}</style><rect width="1200" height="630" fill="#F5F6F1"/><image x="56" y="40" width="345" height="35" href="data:image/svg+xml;base64,${brand}"/><path d="M56 112H1144" stroke="#CBD6D8"/><text x="56" y="159" font-size="21" fill="#506574">${esc(copy.categoryLabel)}</text><rect x="56" y="197" width="108" height="108" rx="12" fill="white" stroke="#CBD6D8"/><image x="70" y="211" width="80" height="80" href="${logo}" preserveAspectRatio="xMidYMid meet"/><text x="194" y="270" font-size="${copy.name.length>24?48:64}" font-weight="700">${esc(copy.name)}</text>${lines(copy.description,zh?70:78).map((line,i)=>`<text x="56" y="${365+i*42}" font-size="28">${esc(line)}</text>`).join('')}<path d="M56 523H1144" stroke="#CBD6D8"/><circle cx="63" cy="568" r="6" fill="#F16C36"/><text x="82" y="575" font-size="19">${zh?'工具资料 · 能力、文档与使用指南':'TOOL PROFILE · CAPABILITIES, SOURCES &amp; SETUP'}</text><text x="1144" y="575" text-anchor="end" font-size="20">agenticdatastack.org</text></svg>`;
}
(async()=>{
 const check=process.argv.includes('--check');const previous=fs.existsSync(manifestPath)?JSON.parse(fs.readFileSync(manifestPath,'utf8')):{};const entries={};
 if(!check)fs.mkdirSync(output,{recursive:true});
 for(const category of categories)for(const component of category.components)for(const locale of ['en','zh']){
  const copy=toolShareContent(category,component,locale),logoPath=path.join(root,'public',component.logo||`/images/projects/${component.slug}.png`);
  const buffer=fs.readFileSync(logoPath),mime=logoPath.endsWith('.svg')?'image/svg+xml':logoPath.endsWith('.webp')?'image/webp':'image/png';
  const source=svg(copy,`data:${mime};base64,${buffer.toString('base64')}`,locale);
  const file=path.join(root,'public',copy.image),sourceHash=hash(source+generatorHash),key=copy.path;
  if(check){
   const saved=previous[key];if(!saved||saved.sourceHash!==sourceHash||!fs.existsSync(file)||saved.pngHash!==hash(fs.readFileSync(file)))throw Error('Regenerate stale or missing tool share card: '+key);
   entries[key]=saved;
  }else{
   const png=await require('sharp')(Buffer.from(source)).png().toBuffer();fs.writeFileSync(file,png);entries[key]={image:copy.image,sourceHash,pngHash:hash(png)};
  }
 }
 if(check){if(JSON.stringify(Object.keys(previous).sort())!==JSON.stringify(Object.keys(entries).sort()))throw Error('Tool share image manifest has obsolete profiles');}
 else fs.writeFileSync(manifestPath,JSON.stringify(entries,null,2)+'\n');
 console.log(`${check?'Verified':'Rendered'} ${Object.keys(entries).length} tool share cards (1200×630).`);
})().catch(e=>{console.error(e.message);process.exitCode=1});
