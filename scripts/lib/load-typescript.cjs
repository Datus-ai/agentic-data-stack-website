const fs=require('node:fs'),path=require('node:path'),ts=require('typescript');
module.exports=function createLoader(root){
 const cache={};
 function load(file){
  file=path.resolve(file);if(cache[file])return cache[file].exports;
  const m={exports:{}};cache[file]=m;
  const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2017,esModuleInterop:true}}).outputText;
  new Function('require','exports','module',code)(name=>{
   const target=name.startsWith('@/')?path.join(root,name.slice(2)):name.startsWith('.')?path.resolve(path.dirname(file),name):null;
   return !target?require(name):target.endsWith('.json')?require(target):load(target+'.ts');
  },m.exports,m);return m.exports;
 }
 return load;
};
