import {test} from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync,spawnSync} from 'node:child_process'
import {readFileSync as read,writeFileSync as write,mkdirSync,mkdtempSync,rmSync,copyFileSync,readdirSync} from 'node:fs'
import {join,dirname,resolve} from 'node:path'
import {tmpdir} from 'node:os'
const root=resolve(import.meta.dirname,'..')
const lock=JSON.parse(read(join(root,'scripts/seda-release-lock.json')))
test('rejects drift in a staged release and repairs only generated aliases and docs',t=>{
  const dir=mkdtempSync(join(tmpdir(),'seda-consistency-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const latest='assets/seda-kit/latest/'
  const docs='ai-readiness/README.md'
  const release='assets/seda-lab/release.json'
  for(const path of [...Object.keys(lock.files),...readdirSync(join(root,latest)).map(name=>latest+name),
    release,docs,'foundation/components.md','scripts/sync-seda.mjs','scripts/seda-release-lock.json','scripts/ai-index.html','tokens.json']){
    const file=join(dir,path)
    mkdirSync(dirname(file),{recursive:true})
    copyFileSync(join(root,path),file)
  }
  const script=join(dir,'scripts/sync-seda.mjs')
  const run=(...args)=>execFileSync(process.execPath,[script,...args],{cwd:dir})
  run()
  const paths=[release,docs,latest+'llms.txt','tokens.json','assets/seda-lab/tokens.html',
    'assets/seda-kit/'+lock.version+'/seda-kit-'+lock.version+'.zip']
  for(const path of paths){
    const file=join(dir,path),original=read(file)
    const replace=path===release||path===docs
    write(file,replace?original.toString().replaceAll(lock.version,'9.9.9'):'stale')
    assert.equal(spawnSync(process.execPath,[script],{cwd:dir}).status,1,path)
    if([docs,latest+'llms.txt','tokens.json'].includes(path)){
      run('--write')
      assert(read(file).equals(original),path)
    }else{
      assert.equal(spawnSync(process.execPath,[script,'--write'],{cwd:dir}).status,1,path)
      write(file,original)
    }
  }
  run()
  const source=join(dir,'library')
  const original=read(join(dir,docs),'utf8')
  for(const path of [docs,'foundation/components.md']){
    const dest=join(source,path)
    mkdirSync(dirname(dest),{recursive:true})
    write(dest,read(join(dir,path),'utf8').replaceAll(lock.version,'9.9.9')+'\nPrivate note\n')
  }
  run('--write','--source-docs',source)
  assert.equal(read(join(source,docs),'utf8'),original+'\nPrivate note\n')
  assert.equal(read(join(dir,docs),'utf8'),original)
  run('--source-docs',source)
})
