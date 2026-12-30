// Render the real cue component with the local TypeScript compiler.
const ts=require('typescript')
const fs=require('node:fs')
const React=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {bank}=require('../app/data/questions.ts')
const mod={}
const source=fs.readFileSync(require.resolve('../app/game/Cue.tsx'),'utf8')
const {outputText}=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022}})
new Function('exports','require',outputText)(mod,require)
module.exports=bank.map(q=>({...q,svg:q.image?renderToStaticMarkup(React.createElement(mod.Cue,{image:q.image})):''}))
