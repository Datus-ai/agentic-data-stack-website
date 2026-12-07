import taxonomy from '@/content/stack-taxonomy.json';
export const stackLayers=taxonomy.layers;
export const stackBlocks=taxonomy.blocks;
export const categoryBlocks:Record<string,string[]>={
 'data-platforms':['data-warehouse'], 'vector-databases':[],
 'agent-frameworks':[], 'tool-integrations':[],
 'catalog-service':['metadata'], 'lake-format':['data-lake'],
 'sql-engine':['query-engine'], 'semantic-layer':['semantic-layer'], 'ontology':['ontology'],
 'etl-elt-tools':['etl-tools'], 'bi-tools':['bi'],
 'data-agents':['data-analytic-agents'], 'scheduler':[],
 'graph-database':[], 'agent-memory':['agent-memory'],
 'agent-sandbox':['agent-sandbox'], 'agent-observability':['agent-observability'],
};
export const articleBlocks:Record<string,string[]>={
 'datus-business-context-hangzhou':['semantic-layer','data-context-store'],
 'agentic-data-stack-evaluation-framework':['quality-testing','agent-observability'],
 'agentic-data-stack-evaluation-faq':['quality-testing','agent-observability'],
 'what-is-agentic-data-stack':[],
};
export function layersForBlocks(blocks:string[]) {
 return [...new Set(blocks.map(id=>stackBlocks.find(b=>b.id===id)?.layer).filter((id):id is string=>!!id))];
}
