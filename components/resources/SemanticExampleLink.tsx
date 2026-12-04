import { localPath, type Locale } from '@/lib/community';
export default function SemanticExampleLink({locale}:{locale:Locale}) {
  const zh=locale==='zh';
  return <aside className="semantic-example-entry"><h2>{zh?'用一个例子检查语义定义':'Test a semantic definition with an example'}</h2><p>{zh?'切换时间、状态与地区，检查定义、SQL 和结果，并观察一对多关联的重复计数。':'Change time, status and region, inspect the definition and SQL, and see how one-to-many joins can overcount.'}</p><a className="text-link" href={localPath('/semantic-layer-example',locale)}>{zh?'打开交互示例':'Try the interactive example'} →</a></aside>;
}
