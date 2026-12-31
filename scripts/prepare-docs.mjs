import assert from 'node:assert/strict'
import {existsSync,mkdirSync,readFileSync as read,writeFileSync as write} from 'node:fs'
import {dirname,join,resolve} from 'node:path'
import {archive,catalogPath,digest,lockPath,revision,sourceBytes,version} from './docs-revision.mjs'

assert.equal(process.argv.length,3,'node scripts/prepare-docs.mjs <library-checkout>')
const root=resolve(import.meta.dirname,'..')
const source=resolve(process.argv[2])
assert.notEqual(root,source,'Use a separate library checkout')
const bytes=path=>read(join(root,path))
const release=JSON.parse(bytes('scripts/seda-release-lock.json'))
const catalog=bytes(catalogPath)
assert.equal(release.version,version)
assert.equal(digest(catalog),release.files[catalogPath],catalogPath)
const changes=new Map()
const originals=new Map()
const lock=revision(catalog,path=>{
  const next=sourceBytes(path,read(join(source,path)))
  changes.set(path,next)
  return next
})
for(const [path,{original}] of Object.entries(JSON.parse(lock).files)){
  if(!original)continue
  const archived=archive+path
  const exists=existsSync(join(root,archived))
  const data=bytes(exists?archived:path)
  assert.equal(digest(data),original.sha256,'Invalid catalog original '+path)
  if(!exists)originals.set(archived,data)
}
// Check every input before touching the portal. Never replace a catalog original.
for(const [path,data] of originals){
  mkdirSync(dirname(join(root,path)),{recursive:true})
  write(join(root,path),data,{flag:'wx'})
}
for(const [path,data] of [...changes,[lockPath,lock]]){
  if(!existsSync(join(root,path))||!bytes(path).equals(data))write(join(root,path),data)
}
console.log('SEDA',version,changes.size,'pages,',originals.size,'originals archived.',lockPath)
