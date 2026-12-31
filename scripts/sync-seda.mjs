// Run from the portal checkout. Only --write changes files, only after verifying the kit.
import { existsSync, mkdirSync, readFileSync as read, writeFileSync as write } from 'node:fs'
import { resolve, join } from 'node:path'
import assert from 'node:assert/strict'
import {archive,digest,lockPath,revision,revisedSpecs,sourceBytes,version as docsVersion} from './docs-revision.mjs'
const root = resolve(import.meta.dirname, '..')
const bytes = path => read(join(root, path))
const json = path => JSON.parse(bytes(path))
const lab = 'assets/seda-lab/'
const release = json(lab+'release.json')
const v = release.packageVersion
assert.match(v, /^\d+\.\d+\.\d+$/)
const kit = 'assets/seda-kit/'+v+'/'
assert.equal(release.kitManifest,'/'+kit+'manifest.json')
const lock=json('scripts/seda-release-lock.json')
assert.equal(lock.version,v)
for(const [path,sha] of Object.entries(lock.files)){
  assert(!path.includes('..')&&/^assets\/seda-(lab|kit)\//.test(path))
  assert.equal(digest(bytes(path)),sha,path)
}
const manifest = json(kit+'manifest.json')
assert.equal(manifest.packageVersion,v)
assert.equal(manifest.version,v)
assert.equal(manifest.packageName,'@seda-ai/ui')
assert.equal(manifest.baseUrl,'https://sedalab.kenymook.ru/'+kit.slice(0,-1))
assert.equal(manifest.archive,'seda-kit-'+v+'.zip')
const files = {package:'seda-ai-ui-'+v+'.tgz',guide:'llms.txt',catalog:'component-catalog.json',tokens:'tokens.json',stylesheet:'styles.css',benchmark:'benchmark.json'}
for(const [key,file] of Object.entries(files)){
  const entry=manifest.assets[key]
  assert.equal(entry.path,file)
  assert.equal(digest(bytes(kit+file)),entry.sha256,file)
}
assert.equal(digest(bytes(kit+manifest.archive)),bytes(kit+manifest.archive+'.sha256').toString().split(/\s/)[0])
assert.equal(release.tokensSha256,manifest.assets.tokens.sha256)
const catalogName='component-catalog.'+manifest.assets.catalog.sha256+'.json'
assert.equal(digest(bytes(lab+catalogName)),manifest.assets.catalog.sha256)
for(const page of ['tokens.html','index.html','create.html']){
  const entry=bytes(lab+page).toString().match(/<script type="module" src="\.\/([\w.-]+\.js)"/)?.[1]
  assert.ok(entry,page)
  assert.ok(entry.includes(digest(bytes(lab+entry))),entry)
}
const catalog=json(kit+files.catalog)
assert.equal(catalog.source.packageVersion,v)
assert.equal(catalog.source.tokensSha256,release.tokensSha256)
const core=catalog.entries.filter(entry=>entry.runtime?.status==='exported')
const preview=catalog.product.entries
const components=[...core,...preview]
assert.equal(core.length,manifest.publicModules)
assert.equal(core.length,catalog.counts.publicModules)
assert.equal(core.length,catalog.counts.configurationRegistrations)
assert.equal(preview.length,catalog.product.configurationRegistrations)
assert.equal(preview.length,catalog.counts.productConfigurationRegistrations)
assert.equal(components.length,catalog.counts.totalConfigurationRegistrations)
assert.equal(new Set(components.map(entry=>entry.id)).size,components.length)
assert.equal(catalog.product.importPath,manifest.packageName+'/product')
assert.equal(catalog.product.stage,'preview')
assert.deepEqual(catalog.product.styles,['@seda-ai/ui/styles.css','@seda-ai/ui/product.css'])
for(const path of ['./product','./product.css','./styles.css'])assert.ok(manifest.packageExports[path],path)
for(const {id,configuration} of components){
  assert.equal(configuration.status,'registered',id)
  assert.ok(configuration.parts.length,id)
}
const guide=bytes(kit+files.guide).toString()
assert.ok(guide.includes(core.length+' основных компонента')&&guide.includes(preview.length+' предварительных компонентов'))
for(const {name} of preview)assert.ok(guide.includes(name),name)
if(/^0[.]11[.]/.test(v)){
  assert.deepEqual([core.length,preview.length],[62,12])
  const tokens=json(kit+files.tokens).$collections
  for(const [theme,rest,hover] of [['Light',20,30],['Dark',80,70]]){
    const border=tokens.semantic.$modes[theme].field.border
    assert.equal(border.rest.$value,'{color.neutral.'+rest+'}')
    assert.equal(border.hover.$value,'{color.neutral.'+hover+'}')
  }
  for(const field of ['text-field','select','text-area']){
    const border=tokens.components.$modes['Mode 1'][field].border
    for(const state of ['default','loading','read-only'])assert.equal(border[state].$value,'{field.border.rest}',field)
    for(const state of ['hover','active'])assert.equal(border[state].$value,'{field.border.hover}',field)
    assert.equal(border.focus.$value,'{field.border.focus}',field)
  }
}
const benchmark=json(kit+files.benchmark)
assert.equal(benchmark.package.version,v)
assert.equal(benchmark.package.manifestSha256,manifest.packageManifestSha256)
assert.equal(benchmark.package.cssSha256,manifest.assets.stylesheet.sha256)
assert.equal(benchmark.summary.planned,benchmark.summary.passedFirst)
assert.equal(benchmark.summary.missing,0)
assert.equal(benchmark.summary.manualEdits.total,0)
assert.ok(guide.includes(manifest.baseUrl+'/'+files.package))
const sync=process.argv.includes('--write')
const updates=[]
// Caddy serves this file at /. Keep old browser-local deep links on the
// original origin without treating them as routes into a server account.
const home='portal/component-lab/index.html'
const product='/api/product/'
const bridge=`<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <title>SEDA · Дизайн-системы</title>
    <link rel="icon" href="data:,">
    <script>
      const query = new URLSearchParams(location.search)
      const path = query.has('view') ? '/assets/seda-lab/welcome.html'
        : query.has('area') || query.has('component') ? '/assets/seda-lab/tokens.html'
        : '${product}'
      location.replace(path + location.search + location.hash)
    </script>
  </head>
  <body>
    <main>
      <a href="${product}">Открыть SEDA</a>
      <a href="/assets/seda-lab/welcome.html?view=systems">Черновики в этом браузере</a>
      <a href="/assets/seda-kit/latest/">Библиотека и инструкции</a>
    </main>
  </body>
</html>
`
if(!existsSync(join(root,home))||bytes(home).toString()!==bridge)updates.push([home,bridge])
const publicPaths=new Set()
if(['welcome.html','personal.html'].some(page=>lock.files[lab+page]||existsSync(join(root,lab+page)))){
  for(const [page,entry] of [['welcome.html','welcome'],['personal.html','tokens']]){
    assert.ok(lock.files[lab+page],page)
    publicPaths.add(lab+page)
    const html=bytes(lab+page).toString()
    for(const [ext,attr] of [['js','src'],['css','href']]){
      const file=html.match(new RegExp(attr+'="\\./('+entry+'\\.[a-f0-9]{64}\\.'+ext+')"'))?.[1]
      assert.ok(file&&lock.files[lab+file]&&file===entry+'.'+lock.files[lab+file]+'.'+ext,page+' '+ext)
      publicPaths.add(lab+file)
    }
    if(page==='welcome.html'){
      assert.match(html,/<noscript>[\s\S]*?<a\b[^>]*href="\/assets\/seda-lab\/[^"]*"[\s\S]*?<\/noscript>/)
    }
  }
}
// The stable path serves clients whose network cannot reach the remote manifest directly.
const latest='assets/seda-kit/latest/'
for(const name of ['manifest.json',files.guide,files.catalog,files.tokens,files.benchmark,files.stylesheet]){
  const data=bytes(kit+name)
  if(!existsSync(join(root,latest+name))||!bytes(latest+name).equals(data))updates.push([latest+name,data])
}
const html=bytes('scripts/ai-index.html').toString().replaceAll('{{version}}',v)
  .replaceAll('{{modules}}',String(core.length)).replaceAll('{{productModules}}',String(preview.length))
  .replaceAll('{{totalModules}}',String(components.length))
if(!existsSync(join(root,latest+'index.html'))||bytes(latest+'index.html').toString()!==html)updates.push([latest+'index.html',html])
const sourceArg=process.argv.indexOf('--source-docs')
const source=sourceArg<0?root:resolve(process.argv[sourceArg+1])
// The 62 catalogued specs include a family document. Icon uses Foundation.
const specs=catalog.entries.map(entry=>entry.specification).filter(spec=>spec.status==='present')
assert.equal(new Set(specs.map(spec=>spec.path)).size,catalog.counts.specifications)
const liveDocs=new Map()
const sourceFile=path=>{
  const file=join(source,path)
  return source!==root&&existsSync(file)?sourceBytes(path,read(file)):bytes(path)
}
const currentDocs=new Map()
for(const {path,sha256} of specs){
  assert.match(path,/^specs\/[a-z0-9-]+\/[a-z0-9-]+\.md$/)
  const pinned=v===docsVersion&&revisedSpecs.includes(path)?archive+path:path
  const data=sourceFile(path)
  currentDocs.set(path,data)
  assert.equal(digest(pinned===path?data:bytes(pinned)),sha256,pinned)
  liveDocs.set(pinned,sha256)
}
if(v===docsVersion){
  // Check all links, document hashes, catalog identity and exact revision against the reviewed lock.
  const expected=revision(bytes(kit+files.catalog),path=>{
    if(!currentDocs.has(path))currentDocs.set(path,sourceFile(path))
    return currentDocs.get(path)
  })
  assert.ok(bytes(lockPath).equals(expected),'Documentation revision mismatch: '+lockPath)
  liveDocs.set(lockPath,digest(expected))
}
for(const [path,data] of currentDocs){
  liveDocs.set(path,digest(data))
  if(!existsSync(join(root,path))||!bytes(path).equals(data))updates.push([path,data])
}
const manuals=['ai-readiness/README.md','foundation/components.md']
for(const file of manuals){
  const published=bytes(file).toString()
  const original=read(join(source,file),'utf8')
  const previous=original.match(/^#{2,3} (?:Подключение )?SEDA (\d+\.\d+\.\d+)/m)?.[1]
  assert.ok(previous,file)
  // Keep historical sections and migration notes pinned.
  const boundary=file.startsWith('ai-')?'### Переход с':'### Управление в Lab'
  const end=original.indexOf(boundary)
  assert(end>0,file)
  const intro=original.slice(0,end).replace(new RegExp(previous.replaceAll('.', '[.]')+'(?![0-9])','g'),v)
  const next=intro+original.slice(end)
  const links=[...intro.matchAll(/\/assets\/seda-kit\/([^/]+)\//g)]
  assert(links.every(link=>link[1]===v),file+' has inconsistent version links')
  if(file.startsWith('ai-')){
    assert(intro.includes('npm install '+manifest.baseUrl+'/'+files.package))
    assert(intro.includes('по '+benchmark.summary.planned+' экранам'), 'Review updated benchmark scope')
  }else assert(intro.includes(manifest.publicModules+' компонент'), 'Review changed module count')
  for(const term of [components.length+' компонент',catalog.product.importPath,...catalog.product.styles]){
    assert.ok(intro.includes(term),file+' missing '+term)
  }
  for(const term of ['field/border/rest','field/border/hover','ChatComposer','голос']){
    assert.ok(intro.includes(term)&&guide.includes(term),file+' and llms.txt must cover '+term)
  }
  for(const name of [files.guide,manifest.archive]) assert.ok(next.includes(manifest.baseUrl+'/'+name),file)
  if(source!==root&&next!==original)updates.push([file,next,source])
  const split=published.indexOf(boundary)
  assert(split>0,file)
  const newline=published.includes('\r\n')?'\r\n':'\n'
  const current=intro.replace(/\r?\n/g,newline)+published.slice(split)
  if(current!==published)updates.push([file,current])
}
if(digest(bytes('tokens.json'))!==release.tokensSha256)updates.push(['tokens.json',bytes(kit+'tokens.json')])
for(const [file,data,dir=root] of updates){
  assert.ok(sync,'Out of sync: '+file+' (run node scripts/sync-seda.mjs --write)')
  mkdirSync(resolve(dir,file,'..'),{recursive:true})
  write(join(dir,file),data)
}
if(process.argv.includes('--live')){
  const get=async url=>{
    const response=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(30000)})
    assert.equal(response.status,200,url)
    return Buffer.from(await response.arrayBuffer())
  }
  const site='https://seda-design-system.kenymook.chatgpt.site/'
  const url='https://sedalab.kenymook.ru/'
  assert.equal(JSON.parse(await get(url+lab+'release.json')).labBuild,release.labBuild)
  for(const file of ['tokens.json',latest+'index.html',...['manifest.json',files.guide,files.catalog,files.tokens,files.benchmark,files.stylesheet].map(name=>latest+name)]){
    assert.equal(digest(await get(url+file)),digest(bytes(file)),file)
  }
  for(const file of manuals){
    assert.equal((await get(url+file)).toString().replaceAll('\r\n','\n'),bytes(file).toString().replaceAll('\r\n','\n'),file)
  }
  for(const [path,sha256] of liveDocs)assert.equal(digest(await get(url+path)),sha256,path)
  assert.equal(digest(await get(url)),digest(bytes(home)),url)
  const entry=(await get(new URL(product,url))).toString()
  assert.ok(entry.includes('src="'+product+'app.js"')&&entry.includes('href="'+product+'app.css"'),'Product entry missing')
  for(const path of publicPaths)assert.equal(digest(await get(url+path)),lock.files[path],path)
  const editor=bytes(lab+'tokens.html')
  assert.equal(digest(await get(url+lab+'tokens.html?area=opacity')),digest(editor),'Direct Lab bookmark')
  for(const ext of ['css','js']){
    const name=editor.toString().match(new RegExp('tokens\\.[a-f0-9]{64}\\.'+ext))?.[0]
    assert.ok(name,'Missing editor '+ext)
    const expected=digest(bytes(lab+name))
    for(const base of [url+lab,new URL(product+lab,url).href]){
      assert.equal(digest(await get(base+name)),expected,base+name)
    }
  }
  for(const file of ['manifest.json',...Object.values(files),manifest.archive,manifest.archive+'.sha256']){
    for(const base of [site,url+kit,site+'releases/'+v+'/']){
      assert.equal(digest(await get(base+file)),digest(bytes(kit+file)),base+file)
    }
  }
  assert.ok((await get(site)).includes('SEDA '+v+'<'))
}
console.log('SEDA',v,core.length,'core +',preview.length,'preview =',components.length,'modules,',specs.length,'specifications. Updated:',updates.map(([file])=>file))
