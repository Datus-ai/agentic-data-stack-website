import translations from '@/content/zh/project-details.json';
import type {ComponentInfo,ExternalLink} from './categories';
import type {Locale} from './community';
type Translation={mainFeatures?:string[];externalLinks?:{title:string;description:string}[]};
const details=translations as Record<string,Translation>;
const commonLinks:Record<string,{title:string;description:string}>={
 'Official product or project reference':{title:'官方项目资料',description:'项目概览与技术信息的官方来源。'},
 'a16z: Your Data Agents Need Context':{title:'a16z：数据 Agent 需要上下文',description:'项目出现在文章及其市场图中；目录分类与 Stack 标签采用本站的分类体系。'},
};
export function projectDetails(component:ComponentInfo,locale:Locale){
 const ontologyLinks:ExternalLink[]=(component.ontologyEvidence?.sources||[]).map(source=>({url:source.url,title:source.title[locale],description:source.description[locale]}));
 const mergeLinks=(links:ExternalLink[])=>[...links,...ontologyLinks.filter(source=>!links.some(link=>link.url===source.url))];
 if(locale==='en')return {features:component.mainFeatures||[],links:mergeLinks(component.externalLinks||[])};
 const translated=details[component.slug];
 const features=component.mainFeatures?.length?translated?.mainFeatures:[];
 if(!features||features.length!==(component.mainFeatures?.length||0))throw new Error(`Missing Chinese features: ${component.slug}`);
 const links:ExternalLink[]=(component.externalLinks||[]).map((link,index)=>{
  const value=translated?.externalLinks?.[index]||commonLinks[link.title];
  if(!value)throw new Error(`Missing Chinese reference: ${component.slug} / ${link.title}`);
  return {...link,...value};
 });
 return {features,links:mergeLinks(links)};
}
const cliNotes:Record<string,string>={
 'unity-catalog':'需具备 JDK 17，从源码构建，执行 sbt createTarball 生成发行包。',
 'hive-metastore':'下载并解压 Hive 二进制包，设置 HIVE_HOME，并使用 schematool 初始化元数据库。',
 'apache-hudi':'从 Maven 或 GitHub 获取 hudi-cli-bundle JAR 与 hudi-cli-with-bundle.sh，按 CLI 文档配置运行。',
 'apache-paimon':'从 Maven Central 获取与运行环境匹配的 paimon-flink-action JAR，按官方文档提交任务。',
 'apache-spark':'可通过 brew install apache-spark 安装 Spark，或通过 pip install pyspark 安装 Python 包；两者用途不同。',
 'cube':'可使用 npx cubejs-cli 执行子命令，或通过 npm install -g cubejs-cli 安装 CLI；子命令请参阅文档。',
 'apache-flink':'从 Flink 官方下载页获取发行包并解压，再按对应版本的文档配置和运行。',
 'redash':'Redash 的管理命令需在已配置的 Docker Compose 环境中执行，具体子命令请查阅项目文档。',
 'wrenai':'从项目 Releases 获取对应平台的启动器，按该版本文档完成自托管部署。',
 'neo4j':'可通过 brew install cypher-shell 安装客户端；Neo4j 发行包也包含该工具。客户端用于连接数据库，并不启动服务。',
 'tigergraph':'GSQL Shell 随 TigerGraph Server 提供；请按对应版本文档连接服务。',
 'nebulagraph':'可从 GitHub Releases 下载 NebulaGraph Console，或按文档使用容器；连接地址与认证参数需按实际环境设置。',
};
export function cliSetup(component:ComponentInfo,locale:Locale){
 if(!component.cliInstall)return null;
 const isNote=!!cliNotes[component.slug];
 return {isCommand:!isNote,text:locale==='zh'&&isNote?cliNotes[component.slug]:component.cliInstall};
}
