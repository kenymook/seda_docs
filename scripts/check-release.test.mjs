import {test} from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync,spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFileSync as read,writeFileSync as write,mkdirSync,mkdtempSync,rmSync,copyFileSync,readdirSync,statSync} from 'node:fs'
import {join,dirname,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {runInNewContext} from 'node:vm'
import {archive,catalogPath,digest,lockPath,pages,revisedSpecs,version as docsVersion} from './docs-revision.mjs'
const root=resolve(import.meta.dirname,'..')
const lock=JSON.parse(read(join(root,'scripts/seda-release-lock.json')))
const catalog=JSON.parse(read(join(root,'assets/seda-kit',lock.version,'component-catalog.json')))
const specs=catalog.entries.map(entry=>entry.specification).filter(spec=>spec.status==='present')
const archived=revisedSpecs.map(path=>archive+path)
const revisionPaths=lock.version===docsVersion?[lockPath,...pages,...archived]:[]
function copy(dir,paths){
  for(const path of paths){
    const file=join(dir,path)
    mkdirSync(dirname(file),{recursive:true})
    copyFileSync(join(root,path),file)
  }
}
test('a documentation revision preserves byte-exact originals and admits only the reviewed pages',()=>{
  if(lock.version!==docsVersion)return
  const dir=mkdtempSync(join(tmpdir(),'seda-docs-'))
  try{
    copy(dir,[catalogPath,'scripts/seda-release-lock.json','scripts/docs-revision.mjs','scripts/prepare-docs.mjs',
      ...revisedSpecs,...pages])
    const script=join(dir,'scripts/prepare-docs.mjs')
    const prepare=()=>spawnSync(process.execPath,[script,root],{cwd:dir})
    const approvals=JSON.parse(read(join(root,lockPath)))
    assert.equal(revisedSpecs.length,10)
    assert.equal(pages.length,17)
    assert.deepEqual(Object.keys(approvals.files).sort(),[...revisedSpecs,...pages].sort())
    for(const path of revisedSpecs){
      const pinned=specs.find(s=>s.path===path)
      const original=read(join(root,archive+path))
      assert.equal(digest(original),pinned.sha256,path)
      assert.equal(approvals.files[path].original.url,'https://sedalab.kenymook.ru/'+archive+path)
      write(join(dir,path),original)
    }
    assert.equal(prepare().status,0)
    assert.equal(prepare().status,0)
    for(const path of [...revisionPaths,...revisedSpecs])assert(read(join(root,path)).equals(read(join(dir,path))),path)
    const tampered=join(dir,archived.at(-1))
    write(tampered,'stale')
    assert.equal(prepare().status,1)
    assert.equal(read(tampered,'utf8'),'stale')
  }finally{
    rmSync(dir,{recursive:true,force:true})
  }
})
test('local links in reviewed pages resolve to published files',()=>{
  if(lock.version!==docsVersion)return
  for(const path of [...revisedSpecs,...pages]){
    const text=read(join(root,path),'utf8')
    for(const [,link] of text.matchAll(/\]\(([^()\s]+)\)/g)){
      const target=new URL(link,'https://sedalab.kenymook.ru/'+path)
      if(target.origin!=='https://sedalab.kenymook.ru')continue
      const relative=decodeURIComponent(target.pathname.slice(1))
      const file=relative===''?'portal/component-lab/index.html':relative.endsWith('/')?relative+'index.html':relative
      const message=path+' → '+link
      assert.match(file,/^(?:(?:foundation|specs|ai-readiness|assets)\/|portal\/component-lab\/index\.html$|tokens\.json$)/,message)
      assert.ok(!file.includes('\\')&&!file.split('/').includes('..'),message)
      assert.ok(statSync(join(root,file),{throwIfNoEntry:false})?.isFile(),message)
    }
  }
})
test('the public entry routes into the product and preserves legacy draft and editor links',()=>{
  const landing=read(join(root,'portal/component-lab/index.html'),'utf8')
  assert.match(landing,/<a href="\/api\/product\/">/)
  assert.match(landing,/<a href="\/assets\/seda-lab\/welcome\.html\?view=systems">/)
  const script=landing.match(/<script>([\s\S]+?)<\/script>/)?.[1]
  assert.ok(script)
  for(const [search,hash,expected] of [
    ['','','/api/product/'],
    ['?src=team%20one','#start','/api/product/'],
    ['?next=//example.com','','/api/product/'],
    ['?view=systems','','/assets/seda-lab/welcome.html'],
    ['?view=overview&draft=d1&area=foundation','#draft','/assets/seda-lab/welcome.html'],
    ['?area=components&component=table','#column','/assets/seda-lab/tokens.html'],
    ['?component=button','','/assets/seda-lab/tokens.html']
  ]){
    const calls=[]
    runInNewContext(script,{URLSearchParams,location:{search,hash,replace:path=>calls.push(path)}})
    assert.deepEqual(calls,[expected+search+hash])
  }
})
test('rejects drift in a staged release and repairs only generated aliases and docs',t=>{
  const dir=mkdtempSync(join(tmpdir(),'seda-consistency-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const latest='assets/seda-kit/latest/'
  const docs='ai-readiness/README.md'
  const release='assets/seda-lab/release.json'
  const home='portal/component-lab/index.html'
  const welcome='assets/seda-lab/welcome.html',personal='assets/seda-lab/personal.html'
  copy(dir,[...Object.keys(lock.files),...specs.map(spec=>spec.path),...readdirSync(join(root,latest)).map(name=>latest+name),
    ...revisionPaths,'scripts/docs-revision.mjs',home,release,docs,'foundation/components.md','scripts/sync-seda.mjs',
    'scripts/seda-release-lock.json','scripts/ai-index.html','tokens.json'])
  const script=join(dir,'scripts/sync-seda.mjs')
  const run=(...args)=>execFileSync(process.execPath,[script,...args],{cwd:dir})
  run()
  if(revisionPaths.length){
    const file=join(dir,lockPath)
    const revision=JSON.parse(read(file))
    revision.files[revisedSpecs[0]].original.url=revision.files[revisedSpecs[0]].url
    write(file,JSON.stringify(revision,null,2)+'\n')
    assert.equal(spawnSync(process.execPath,[script,'--write'],{cwd:dir}).status,1)
    copy(dir,[lockPath])
  }
  // Exercise the first upgrade even when testing from a previous Lab release.
  if(!lock.files[welcome]){
    const staged=structuredClone(lock)
    const put=(path,data)=>{
      staged.files[path]=createHash('sha256').update(data).digest('hex')
      write(join(dir,path),data)
    }
    const tokens=read(join(dir,'assets/seda-lab/tokens.html'),'utf8').replace(/<script [^>]*id="studio-pages">.*?<\/script>/,'')
    put(personal,tokens)
    for(const file of tokens.matchAll(/\.\/(tokens\.[a-f0-9]{64}\.(?:css|js))"/g)){
      put('assets/seda-lab/'+file[1].replace('tokens.','welcome.'),read(join(dir,'assets/seda-lab',file[1])))
    }
    put(welcome,tokens.replaceAll('./tokens.','./welcome.')+'<noscript><a href="/assets/seda-lab/">Lab</a></noscript>')
    write(join(dir,'scripts/seda-release-lock.json'),JSON.stringify(staged))
    run('--write')
  }
  assert.equal(read(join(dir,home),'utf8'),read(join(root,home),'utf8'))
  const paths=[release,docs,latest+'llms.txt',latest+'index.html','tokens.json','assets/seda-lab/tokens.html',
    ...(revisionPaths.length?[lockPath,archived[0],...pages]:[]),
    'specs/inputs/chat-composer.md','specs/inputs/text-field.md','specs/inputs/select.md',
    home,welcome,personal,'assets/seda-kit/'+lock.version+'/seda-kit-'+lock.version+'.zip']
  for(const path of paths){
    const file=join(dir,path),original=read(file)
    const replace=path===release||path===docs
    write(file,replace?original.toString().replaceAll(lock.version,'9.9.9'):'stale')
    assert.equal(spawnSync(process.execPath,[script],{cwd:dir}).status,1,path)
    if([home,docs,latest+'llms.txt',latest+'index.html','tokens.json'].includes(path)){
      run('--write')
      assert(read(file).equals(original),path)
    }else{
      assert.equal(spawnSync(process.execPath,[script,'--write'],{cwd:dir}).status,1,path)
      write(file,original)
    }
  }
  run()
  const source=join(dir,'library')
  const spec='specs/inputs/chat-composer.md'
  mkdirSync(dirname(join(source,spec)),{recursive:true})
  copyFileSync(join(root,spec),join(source,spec))
  write(join(dir,spec),'stale')
  const original=read(join(dir,docs),'utf8')
  for(const path of [docs,'foundation/components.md']){
    const dest=join(source,path)
    mkdirSync(dirname(dest),{recursive:true})
    write(dest,read(join(dir,path),'utf8').replaceAll(lock.version,'9.9.9')+'\nPrivate note\n')
  }
  run('--write','--source-docs',source)
  assert(read(join(dir,spec)).equals(read(join(root,spec))))
  assert.equal(read(join(source,docs),'utf8'),original+'\nPrivate note\n')
  assert.equal(read(join(dir,docs),'utf8'),original)
  run('--source-docs',source)
  write(join(source,spec),'different source than the catalog')
  assert.equal(spawnSync(process.execPath,[script,'--write','--source-docs',source],{cwd:dir}).status,1)
  assert(read(join(dir,spec)).equals(read(join(root,spec))))
})
