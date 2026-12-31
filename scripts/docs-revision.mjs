import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'

// Editorial changes for this release only. A new kit uses its own catalog by default.
export const version='0.11.0'
export const catalogPath='assets/seda-kit/'+version+'/component-catalog.json'
export const archive='assets/seda-docs/'+version+'/'
export const lockPath=archive+'docs-lock.json'
export const revisedSpecs=[
  'specs/actions/command-bar.md',
  'specs/data-display/text.md',
  'specs/feedback/popover.md',
  'specs/inputs/chat-composer.md',
  'specs/inputs/editable-text.md',
  'specs/inputs/multi-select.md',
  'specs/inputs/number-field.md',
  'specs/navigation/tree.md',
  'specs/overlays-layout/inline-toolbar.md',
  'specs/overlays-layout/split-view.md'
]
export const pages=[
  'ai-readiness/audit-checklist.md',
  'ai-readiness/audit-report-template.md',
  'ai-readiness/manifesto.md',
  'ai-readiness/maturity-model.md',
  'ai-readiness/pilot-offer.md',
  'ai-readiness/pilots/settings-form/implementation-handoff.md',
  'ai-readiness/pilots/settings-form/phase-2.md',
  'ai-readiness/prompt-library.md',
  'ai-readiness/validation-prompts.md',
  'foundation/component-anatomy.md',
  'foundation/content.md',
  'foundation/interaction-model.md',
  'foundation/react-provider.md',
  'ai-readiness/pilots/settings-form/evidence.md',
  'foundation/color-semantics.md',
  'foundation/color.md',
  'foundation/theming.md'
]
export const digest=data=>createHash('sha256').update(data).digest('hex')
export const sourceBytes=(path,data)=>pages.includes(path)
  ?Buffer.from(data.toString().replaceAll('\r\n','\n')):data
const url=path=>'https://sedalab.kenymook.ru/'+path

// Derive every path from the reviewed list. No file name or URL from a lock is executed.
export function revision(catalogBytes,load){
  const catalog=JSON.parse(catalogBytes)
  assert.equal(catalog.source.packageVersion,version)
  const specs=catalog.entries.map(e=>e.specification).filter(s=>s.status==='present')
  const files={}
  for(const path of [...revisedSpecs,...pages]){
    const current=load(path)
    assert.ok(current.length,path)
    const entry={url:url(path),sha256:digest(current)}
    if(revisedSpecs.includes(path)){
      const pinned=specs.find(s=>s.path===path)
      assert.ok(pinned,'Missing catalog entry '+path)
      assert.notEqual(entry.sha256,pinned.sha256,'Unrevised specification '+path)
      entry.original={url:url(archive+path),sha256:pinned.sha256}
    }
    files[path]=entry
  }
  return Buffer.from(JSON.stringify({
    version,revision:2,catalog:{url:url(catalogPath),sha256:digest(catalogBytes)},files
  },null,2)+'\n')
}
