import {Shell} from '@/components/community/Pages';
import {categories,getCategoryProjects} from '@/lib/categories';
import {categoryZh} from '@/lib/zh-resources';
import {localPath,type Locale} from '@/lib/community';
export default function StackCategories({locale}:{locale:Locale}){
 const zh=locale==='zh';
 return <Shell locale={locale}><section className="page-hero site-width has-pattern"><p className="eyebrow">THE STACK</p><h1>{zh?'探索 Agent-ready\n数据技术栈。':'Explore the agent-ready\ndata stack.'}</h1><p className="hero-copy">{zh?'按技术分类了解组件，探索数据系统如何服务 Agent。':'Browse components by category and explore how data systems support agents.'}</p><nav className="stack-view-switch" aria-label={zh?'浏览方式':'Browse the stack'}><a href={localPath('/stack',locale)} aria-current="page">{zh?'按分类':'By category'}</a><a href={localPath('/agentic-data-tools',locale)}>{zh?'按工具':'By tool'}</a></nav></section><section className="site-section"><div className="site-width topic-grid">{categories.map(category=><a className="topic-card" href={localPath(`/resources/${category.slug}`,locale)} key={category.slug}><span className="topic-index">{getCategoryProjects(category).length} {zh?'个项目':'projects'}</span><h3>{zh?categoryZh[category.slug].title:category.title}</h3><p>{zh?categoryZh[category.slug].description:category.description}</p><span className="text-link">{zh?'探索项目':'Explore projects'} →</span></a>)}</div></section></Shell>;
}
