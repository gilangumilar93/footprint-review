const fail = () => { throw Error('Invalid case') }
const sources = ['mail','public','settings','breach-notice']
const stages = ['reference','sent','acknowledged','verification-needed','bounced','refused','provider-confirmed','source-checked']
const topics = ['consent','recovery','verification','reporting','retention','providers']
function shape(value,keys) {
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
      Object.keys(value).some(k=>!keys.includes(k))) fail()
}
function matchFor(kind,id,country) {
  if(typeof id!=='string'||id.length>254) fail()
  if(kind==='email'){
    if(country!==undefined || !/^[a-z0-9_+%-]+(?:\.[a-z0-9_+%-]+)*@(?:[a-z0-9-]+\.)+[a-z]{2,63}$/i.test(id)) fail()
    const key=s=>s.split('@')[0]+'@'+s.split('@')[1].toLowerCase()
    const target=key(id)
    return text=>(text.match(/[a-z0-9_+%.\-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+/gi)||[]).some(s=>key(s)===target)
  }
  if(kind!=='phone'||!/^\+[1-9]\d{7,14}$/.test(id)) fail()
  const forms=[id.slice(1)]
  if(country!==undefined){
    if(country!=='ID'||!/^\+628\d{8,12}$/.test(id)) fail()
    forms.push('0'+id.slice(3))
  }
  return text=>(text.match(/(?<![\w+])\+?\d(?:[ ().-]{0,4}\d){7,}(?!\w)/g)||[])
    .some(s=>forms.includes(s.replace(/\D/g,'')))
}
export function review(input) {
  shape(input,['kind','identifier','country','control','evidence','changes'])
  const {kind,identifier,country,control='unknown',evidence=[],changes=[]}=input
  if(!['yes','no','unknown'].includes(control)||!Array.isArray(evidence)||evidence.length>100||
    !Array.isArray(changes)||changes.length>20||changes.some(x=>typeof x!=='string')) fail()
  const matches=matchFor(kind,identifier,country)
  const observations=evidence.map((item,index)=>{
    shape(item,['source','text','stage'])
    const {source,text,stage='reference'}=item
    if(!sources.includes(source)||!stages.includes(stage)||typeof text!=='string'||text.length>30000) fail()
    return {index,source,reportedStage:stage,match:matches(text)?'candidate':'no-exact-match-in-sample'}
  })
  const proposals=[...new Set(changes.map(c=>topics.includes(c)?c:'other-redacted'))]
  const risks=['Verify alternate sign-in and recovery before unlinking.','Check balances, retention, content and subscription effects.']
  if(control!=='yes')risks.unshift('Do not challenge or contact this identifier. Verify past ownership separately.')
  if(observations.some(o=>o.source==='breach-notice'&&o.match==='candidate'))risks.push('Review account security on a trusted device. A breach notice does not prove takeover.')
  return {
    alias:kind==='phone'?'Phone A':'Email A',control,observations,risks,
    coverage:'Only supplied samples. Status labels are user assertions. No deletion inferred.',
    blockedChallenges:control!=='yes',actionsTaken:[],requiresApprovalPerAction:true,
    update:proposals.length?{topics:proposals,status:'proposed',next:'Present a redacted diff, tests and rollback. Obtain approval before editing.'}:null
  }
}
