// Stage only tested public builds. Does not change the remote site or owner data.
import {readFileSync as read,writeFileSync as write,existsSync,mkdirSync} from 'node:fs'
import {resolve,join,dirname} from 'node:path'
import {createHash,randomUUID} from 'node:crypto'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
const [dist,kit,source]=process.argv.slice(2)
assert(dist&&kit,'node scripts/prepare-seda.mjs <public Lab dist> <verified kit>')
const root=resolve(import.meta.dirname,'..')
const meta=JSON.parse(read(join(dist,'build-metadata.json')))
const manifest=JSON.parse(read(join(kit,'manifest.json')))
const version=manifest.version
const hash=data=>createHash('sha256').update(data).digest('hex')
assert.match(version,/^\d+\.\d+\.\d+$/)
assert.equal(version,meta.provenance.packageVersion)
assert.equal(version,manifest.packageVersion)
assert(meta.validation.valid&&meta.sourceAudit.valid&&meta.installedPackage&&!meta.sourceAlias)
assert.equal(meta.provenance.tokensSha256,manifest.assets.tokens.sha256)
assert.equal(hash(read(join(dist,'component-catalog.json'))),manifest.assets.catalog.sha256)
assert.equal(manifest.archive,'seda-kit-'+version+'.zip')
const staged=new Map()
const kitRoot='assets/seda-kit/'+version+'/'
const lab='assets/seda-lab/'
for(const path of ['manifest.json',manifest.archive,manifest.archive+'.sha256',...Object.values(manifest.assets).map(a=>a.path)]){
  assert.match(path,/^[a-zA-Z0-9][\w.-]+$/)
  const data=read(join(kit,path))
  const name=kitRoot+path
  if(existsSync(join(root,name)))assert(read(join(root,name)).equals(data),'Immutable file changed: '+path)
  staged.set(name,data)
}
for(const a of Object.values(manifest.assets))assert.equal(hash(staged.get(kitRoot+a.path)),a.sha256)
assert.equal(hash(staged.get(kitRoot+manifest.archive)),staged.get(kitRoot+manifest.archive+'.sha256').toString().split(/\s/)[0])
for(const {path,sha256} of meta.artifacts){
  assert(!path.includes('..')&&!path.includes('\\')&&/^[a-zA-Z0-9_][\w./-]*$/.test(path),path)
  const data=read(join(dist,path))
  assert.equal(hash(data),sha256,path)
  if(path==='component-catalog.json'||/^(references\/)?[\w-]+\.(js|css)$/.test(path))continue
  staged.set(lab+path,data)
}
assert(staged.has(lab+'tokens.html')&&[...staged.keys()].some(k=>k.startsWith(lab+'chunks/')))
// The public entry and its local editor ship together. Never leave an old
// welcome page pointing at assets outside the active release lock.
const publicPages=[lab+'welcome.html',lab+'personal.html']
if(publicPages.some(path=>staged.has(path)||existsSync(join(root,path)))){
  for(const path of publicPages)assert(staged.has(path),'Missing public entry: '+path)
}
const lock={version,files:Object.fromEntries([...staged].map(([path,data])=>[path,hash(data)]))}
write(join(root,'scripts/seda-release-lock.json'),JSON.stringify(lock,null,2)+'\n')
const current=JSON.parse(read(join(root,lab+'release.json')))
const unchanged=[...staged].every(([file,data])=>existsSync(join(root,file))&&read(join(root,file)).equals(data))
if(!unchanged||current.packageVersion!==version){
  staged.set(lab+'release.json',Buffer.from(JSON.stringify({
    labBuild:'v-'+randomUUID(),released:meta.builtAt.slice(0,10),configuration:'public-shared',
    tokensSha256:manifest.assets.tokens.sha256,configurationRevision:'lab-ai-kit-'+version,
    packageVersion:version,kitManifest:'/'+kitRoot+'manifest.json'
  },null,2)+'\n'))
  for(const [file,data] of staged){
    const name=join(root,file)
    mkdirSync(dirname(name),{recursive:true})
    write(name,data)
  }
}
execFileSync(process.execPath,[join(import.meta.dirname,'sync-seda.mjs'),'--write',...(source?['--source-docs',resolve(source)]:[])],{stdio:'inherit'})
