(()=>{'use strict';
const KEY='omeka_s_training_v1';
const vocabNames=['Espécie documental','Tipo de conteúdo','Estado do documento','Tipo de conjunto','Tipo de suporte','Tipo de representação','Técnica de produção','Ocupação','Tipo de organização','Tipo de família','Tipo de evento','Tipo de atividade','Tipo de local','Tipo de data','Situação jurídica'];
const templates=[
 {name:'Record',cls:'rico:Record',required:['rico:title','rico:identifier','rico:hasDocumentaryFormType','rico:scopeAndContent','rico:creationDate','rico:isOrWasIncludedIn','rico:recordResourceExtent'],fields:['rico:title','rico:identifier','rico:hasDocumentaryFormType','rico:hasContentOfType','rico:hasRecordState','rico:classification','rico:hasOrHadLegalStatus','rico:scopeAndContent','rico:structure','rico:generalDescription','rico:hasOrHadSubject','rico:hasOrHadMainSubject','rico:hasContentWhichRepresents','rico:hasOrHadLanguage','rico:hasCreator','rico:hasAuthor','rico:hasAddressee','rico:hasPublisher','rico:hasAccumulator','rico:hasOrHadHolder','rico:hasOrHadIntellectualPropertyRightsHolder','rico:creationDate','rico:hasCreationDate','rico:publicationDate','rico:isOrWasIncludedIn','rico:isAssociatedWithEvent','rico:documents','rico:isAssociatedWithPlace','rico:hasOrHadDigitalInstantiation','rico:hasOrHadAnalogueInstantiation','rico:isCopyOf','rico:recordResourceExtent','rico:history','rico:recordResourceSourceOfInformation','rico:conditionsOfAccess','rico:conditionsOfUse','rico:authenticityNote','rico:integrityNote']},
 {name:'RecordPart',cls:'rico:RecordPart',required:['rico:title','rico:identifier','rico:isOrWasConstituentOf','rico:scopeAndContent'],fields:['rico:title','rico:identifier','rico:isOrWasConstituentOf','rico:rankInSequence','rico:directlyFollowsInSequence','rico:hasDocumentaryFormType','rico:hasContentOfType','rico:hasRecordState','rico:classification','rico:hasOrHadLegalStatus','rico:scopeAndContent','rico:structure','rico:generalDescription','rico:hasOrHadSubject','rico:hasContentWhichRepresents','rico:hasOrHadLanguage','rico:hasCreator','rico:hasOrHadIntellectualPropertyRightsHolder','rico:creationDate','rico:isAssociatedWithEvent','rico:isAssociatedWithPlace','rico:recordResourceExtent','rico:history','rico:conditionsOfAccess','rico:conditionsOfUse','rico:authenticityNote','rico:integrityNote']},
 {name:'Instantiation',cls:'rico:Instantiation',required:['rico:title','rico:identifier'],fields:['rico:title','rico:identifier','rico:generalDescription','rico:hasCarrierType','rico:hasRepresentationType','rico:hasProductionTechniqueType','rico:productionTechnique','rico:instantiationExtent','rico:carrierExtent','rico:instantiationStructure','rico:physicalCharacteristicsNote','rico:qualityOfRepresentationNote','rico:creationDate','rico:hasCreator','rico:isOrWasDerivedFromInstantiation','rico:migratedFrom','rico:isOrWasComponentOf','rico:hasOrHadHolder','rico:history','rico:conditionsOfAccess','rico:conditionsOfUse','rico:hasOrHadIntellectualPropertyRightsHolder','rico:authenticityNote']},
 {name:'RecordSet',cls:'rico:RecordSet',required:['rico:title','rico:identifier','rico:hasRecordSetType','rico:scopeAndContent','rico:recordResourceExtent','rico:allMembersWithCreationDate'],fields:['rico:title','rico:identifier','rico:hasRecordSetType','rico:classification','rico:scopeAndContent','rico:structure','rico:generalDescription','rico:hasOrHadSubject','rico:recordResourceExtent','rico:hasCreator','rico:hasAccumulator','rico:hasOrHadHolder','rico:allMembersWithCreationDate','rico:isOrWasIncludedIn','rico:history','rico:accruals','rico:accrualsStatus','rico:conditionsOfAccess','rico:conditionsOfUse']},
 {name:'Person',cls:'rico:Person',required:['rico:name','rico:history'],fields:['rico:name','rico:hasOrHadAgentName','rico:identifier','rico:history','rico:generalDescription','rico:hasOrHadOccupationOfType','rico:hasOrHadDemographicGroup','rico:hasOrHadLanguage','rico:hasOrHadLegalStatus','rico:birthDate','rico:deathDate','rico:hasBirthPlace','rico:hasDeathPlace','rico:agentHasOrHadLocation','rico:isOrWasMemberOf','rico:isOrWasParticipantIn','rico:performsOrPerformed','rico:hasOrHadWorkRelationWith','rico:hasFamilyAssociationWith','rico:isChildOf','rico:hasOrHadSpouse','rico:hasOrHadTeacher','rico:knows']},
 {name:'Group / Family',cls:'rico:Group',required:['rico:name','rico:history'],fields:['rico:name','rico:hasOrHadAgentName','rico:identifier','rico:history','rico:generalDescription','rico:hasFamilyType','rico:hasOrHadDemographicGroup','rico:hasOrHadLanguage','rico:hasOrHadLegalStatus','rico:beginningDate','rico:endDate','rico:agentHasOrHadLocation','rico:isOrWasParticipantIn','rico:hasOrHadLeader','rico:isOrWasSubdivisionOf','rico:isSuccessorOf','rico:hasOrHadWorkRelationWith','rico:performsOrPerformed']},
 {name:'CorporateBody',cls:'rico:CorporateBody',required:['rico:name','rico:hasOrHadCorporateBodyType','rico:history'],fields:['rico:name','rico:hasOrHadAgentName','rico:identifier','rico:hasOrHadCorporateBodyType','rico:history','rico:generalDescription','rico:hasOrHadLegalStatus','rico:hasOrHadLanguage','rico:hasOrHadDemographicGroup','rico:beginningDate','rico:endDate','rico:agentHasOrHadLocation','rico:isOrWasParticipantIn','rico:isSuccessorOf','rico:hasOrHadLeader','rico:isOrWasSubdivisionOf','rico:isOrWasUnderAuthorityOf','rico:hasOrHadWorkRelationWith','rico:performsOrPerformed']},
 {name:'Event',cls:'rico:Event',required:['rico:name','rico:hasEventType','rico:generalDescription','rico:date'],fields:['rico:name','rico:identifier','rico:hasEventType','rico:generalDescription','rico:history','rico:date','rico:beginningDate','rico:endDate','rico:occurredAtDate','rico:hasOrHadLocation','rico:hasOrHadParticipant','rico:isOrWasSubeventOf','rico:affectsOrAffected','rico:resultsOrResultedIn','rico:followsOrFollowed']},
 {name:'Activity',cls:'rico:Activity',required:['rico:name','rico:hasActivityType','rico:generalDescription'],fields:['rico:name','rico:identifier','rico:hasActivityType','rico:generalDescription','rico:history','rico:beginningDate','rico:endDate','rico:hasOrHadLocation','rico:isOrWasPerformedBy','rico:isOrWasSubeventOf','rico:resultsOrResultedIn']},
 {name:'Place',cls:'rico:Place',required:['rico:name','rico:hasOrHadPlaceType'],fields:['rico:name','rico:hasOrHadPlaceName','rico:identifier','rico:hasOrHadPlaceType','rico:generalDescription','rico:history','rico:location','rico:geographicalCoordinates','rico:isOrWasPartOf','rico:beginningDate','rico:endDate']},
 {name:'Date',cls:'rico:Date',required:['rico:expressedDate','rico:normalizedDateValue'],fields:['rico:expressedDate','rico:normalizedDateValue','rico:identifier','rico:hasDateType','rico:dateQualifier','rico:isWithin','rico:generalDescription']},
 {name:'Concept / Thing',cls:'rico:Concept',required:['rico:name','rico:type','rico:generalDescription'],fields:['rico:name','rico:hasOrHadName','rico:identifier','rico:type','rico:generalDescription','rico:note','rico:date','rico:beginningDate','rico:endDate','rico:isAssociatedWithDate','rico:isOrWasPartOf','rico:isRelatedTo','rico:followsOrFollowed','rico:isAssociatedWithEvent','rico:isAssociatedWithPlace','rico:hasOrHadLocation','rico:hasOrHadOwner','rico:isEquivalentTo']}
];
const propLabels={
'rico:title':'Title','rico:name':'Name','rico:identifier':'Identifier','rico:hasDocumentaryFormType':'has documentary form type','rico:hasContentOfType':'has content of type','rico:hasRecordState':'has record state','rico:classification':'classification','rico:hasOrHadLegalStatus':'has or had legal status','rico:scopeAndContent':'scope and content','rico:structure':'structure','rico:generalDescription':'general description','rico:hasOrHadSubject':'has or had subject','rico:hasOrHadMainSubject':'has or had main subject','rico:hasContentWhichRepresents':'has content which represents','rico:hasOrHadLanguage':'has or had language','rico:hasCreator':'has creator','rico:hasAuthor':'has author','rico:hasAddressee':'has addressee','rico:hasPublisher':'has publisher','rico:hasAccumulator':'has accumulator','rico:hasOrHadHolder':'has or had holder','rico:hasOrHadIntellectualPropertyRightsHolder':'has or had intellectual property rights holder','rico:creationDate':'creation date','rico:hasCreationDate':'has creation date','rico:publicationDate':'publication date','rico:isOrWasIncludedIn':'is or was included in','rico:isAssociatedWithEvent':'is associated with event','rico:documents':'documents','rico:isAssociatedWithPlace':'is associated with place','rico:hasOrHadDigitalInstantiation':'has or had digital instantiation','rico:hasOrHadAnalogueInstantiation':'has or had analogue instantiation','rico:isCopyOf':'is copy of','rico:recordResourceExtent':'record resource extent','rico:history':'history','rico:recordResourceSourceOfInformation':'record resource source of information','rico:conditionsOfAccess':'conditions of access','rico:conditionsOfUse':'conditions of use','rico:authenticityNote':'authenticity note','rico:integrityNote':'integrity note','rico:isOrWasConstituentOf':'is or was constituent of','rico:rankInSequence':'rank in sequence','rico:directlyFollowsInSequence':'directly follows in sequence','rico:hasOrHadInstantiation':'has or had instantiation','rico:hasCarrierType':'has carrier type','rico:hasRepresentationType':'has representation type','rico:hasProductionTechniqueType':'has production technique type','rico:productionTechnique':'production technique','rico:instantiationExtent':'instantiation extent','rico:carrierExtent':'carrier extent','rico:instantiationStructure':'instantiation structure','rico:physicalCharacteristicsNote':'physical characteristics note','rico:qualityOfRepresentationNote':'quality of representation note','rico:isOrWasDerivedFromInstantiation':'is or was derived from instantiation','rico:migratedFrom':'migrated from','rico:isOrWasComponentOf':'is or was component of','rico:hasRecordSetType':'has record set type','rico:allMembersWithCreationDate':'all members with creation date','rico:accruals':'accruals','rico:accrualsStatus':'accruals status','rico:hasOrHadAgentName':'has or had agent name','rico:hasOrHadOccupationOfType':'has or had occupation of type','rico:hasOrHadDemographicGroup':'has or had demographic group','rico:birthDate':'birth date','rico:deathDate':'death date','rico:hasBirthPlace':'has birth place','rico:hasDeathPlace':'has death place','rico:agentHasOrHadLocation':'agent has or had location','rico:isOrWasMemberOf':'is or was member of','rico:isOrWasParticipantIn':'is or was participant in','rico:performsOrPerformed':'performs or performed','rico:hasOrHadWorkRelationWith':'has or had work relation with','rico:hasFamilyAssociationWith':'has family association with','rico:isChildOf':'is child of','rico:hasOrHadSpouse':'has or had spouse','rico:hasOrHadTeacher':'has or had teacher','rico:knows':'knows','rico:hasFamilyType':'has family type','rico:beginningDate':'beginning date','rico:endDate':'end date','rico:hasOrHadLeader':'has or had leader','rico:isOrWasSubdivisionOf':'is or was subdivision of','rico:isSuccessorOf':'is successor of','rico:hasOrHadCorporateBodyType':'has or had corporate body type','rico:isOrWasUnderAuthorityOf':'is or was under authority of','rico:hasEventType':'has event type','rico:date':'date','rico:occurredAtDate':'occurred at date','rico:hasOrHadLocation':'has or had location','rico:hasOrHadParticipant':'has or had participant','rico:isOrWasSubeventOf':'is or was subevent of','rico:affectsOrAffected':'affects or affected','rico:resultsOrResultedIn':'results or resulted in','rico:followsOrFollowed':'follows or followed','rico:hasActivityType':'has activity type','rico:isOrWasPerformedBy':'is or was performed by','rico:hasOrHadPlaceName':'has or had place name','rico:hasOrHadPlaceType':'has or had place type','rico:location':'location','rico:geographicalCoordinates':'geographical coordinates','rico:isOrWasPartOf':'is or was part of','rico:expressedDate':'expressed date','rico:normalizedDateValue':'normalized date value','rico:hasDateType':'has date type','rico:dateQualifier':'date qualifier','rico:isWithin':'is within','rico:hasOrHadName':'has or had name','rico:type':'type','rico:note':'note','rico:isAssociatedWithDate':'is associated with date','rico:isRelatedTo':'is related to','rico:isEquivalentTo':'is equivalent to','rico:hasOrHadLocation':'has or had location','rico:hasOrHadOwner':'has or had owner'
};
const moduleCatalog=[['Collecting','Recebimento de contribuições do público','Permite simular formulários de contribuição e fluxo de avaliação.'],['Mapping','Mapas e georreferenciamento','Representa itens e locais em mapas; a cartilha usa rico:geographicalCoordinates.'],['Timeline','Linha do tempo','Organiza itens por propriedades de data configuradas no site.'],['ValueSuggest','Sugestões de valores','Apoia a seleção de valores controlados nos campos.'],['CustomVocab','Vocabulários personalizados','Gerencia listas de termos controlados.'],['CSV Import','Importação de planilhas','Simula mapeamento de colunas para propriedades do Omeka S.'],['IIIF Server','Apresentação de imagens','Módulo complementar para imagens compatíveis com IIIF.'],['LOA / GraphDB','Conexões RDF','Simulação conceitual da exportação RDF e consulta de relações.']];

// Propriedades RiC-O que representam relações entre recursos (não valores textuais).
const relationTargets={
'rico:hasCreator':['Person','Group / Family','CorporateBody'],
'rico:hasAuthor':['Person','Group / Family','CorporateBody'],
'rico:hasAddressee':['Person','Group / Family','CorporateBody'],
'rico:hasPublisher':['Person','Group / Family','CorporateBody'],
'rico:hasAccumulator':['Person','Group / Family','CorporateBody'],
'rico:hasOrHadHolder':['Person','Group / Family','CorporateBody'],
'rico:hasOrHadIntellectualPropertyRightsHolder':['Person','Group / Family','CorporateBody'],
'rico:isOrWasIncludedIn':['RecordSet'],
'rico:isAssociatedWithEvent':['Event'],
'rico:documents':['Person','Group / Family','CorporateBody','Event','Activity','Place','Concept / Thing'],
'rico:isAssociatedWithPlace':['Place'],
'rico:hasOrHadDigitalInstantiation':['Instantiation'],
'rico:hasCreationDate':['Date'],
'rico:date':['Date'],
'rico:birthDate':['Date'],
'rico:deathDate':['Date'],
'rico:beginningDate':['Date'],
'rico:endDate':['Date'],
'rico:hasOrHadAnalogueInstantiation':['Instantiation'],
'rico:isCopyOf':['Record','RecordPart'],
'rico:isOrWasConstituentOf':['Record','RecordPart','RecordSet'],
'rico:directlyFollowsInSequence':['RecordPart'],
'rico:hasOrHadInstantiation':['Instantiation'],
'rico:isOrWasDerivedFromInstantiation':['Instantiation'],
'rico:isOrWasComponentOf':['Record','RecordPart','RecordSet'],
'rico:hasOrHadSubject':['Concept / Thing'],
'rico:hasOrHadMainSubject':['Concept / Thing'],
'rico:hasContentWhichRepresents':['Person','Group / Family','CorporateBody','Event','Place','Concept / Thing'],
'rico:hasBirthPlace':['Place'],
'rico:hasDeathPlace':['Place'],
'rico:agentHasOrHadLocation':['Place'],
'rico:isOrWasMemberOf':['Group / Family','CorporateBody'],
'rico:isOrWasParticipantIn':['Event','Activity'],
'rico:performsOrPerformed':['Activity'],
'rico:hasOrHadWorkRelationWith':['Person','Group / Family','CorporateBody'],
'rico:hasFamilyAssociationWith':['Person','Group / Family'],
'rico:isChildOf':['Person'],
'rico:hasOrHadSpouse':['Person'],
'rico:hasOrHadTeacher':['Person'],
'rico:knows':['Person'],
'rico:hasOrHadLeader':['Person'],
'rico:isOrWasSubdivisionOf':['Group / Family','CorporateBody','Place'],
'rico:isSuccessorOf':['Group / Family','CorporateBody'],
'rico:isOrWasUnderAuthorityOf':['Group / Family','CorporateBody'],
'rico:hasOrHadLocation':['Place'],
'rico:hasOrHadParticipant':['Person','Group / Family','CorporateBody'],
'rico:isOrWasSubeventOf':['Event'],
'rico:affectsOrAffected':['Person','Group / Family','CorporateBody','Record','RecordPart','Place'],
'rico:resultsOrResultedIn':['Record','RecordPart','Event','Activity'],
'rico:followsOrFollowed':['Event','Activity','Record','RecordPart'],
'rico:isOrWasPerformedBy':['Person','Group / Family','CorporateBody'],
'rico:isOrWasPartOf':['Place','Concept / Thing','RecordSet'],
'rico:isWithin':['Date'],
'rico:isAssociatedWithDate':['Date'],
'rico:isRelatedTo':['Person','Group / Family','CorporateBody','Event','Activity','Place','Date','Record','RecordPart','RecordSet','Instantiation','Concept / Thing'],
'rico:isEquivalentTo':['Concept / Thing'],
'rico:hasOrHadOwner':['Person','Group / Family','CorporateBody']
};
const relationClasses={'Record':'rico:Record','RecordPart':'rico:RecordPart','Instantiation':'rico:Instantiation','RecordSet':'rico:RecordSet','Person':'rico:Person','Group / Family':'rico:Group','CorporateBody':'rico:CorporateBody','Event':'rico:Event','Activity':'rico:Activity','Place':'rico:Place','Date':'rico:Date','Concept / Thing':'rico:Concept'};
function getRelationList(value){if(Array.isArray(value))return value;try{const v=JSON.parse(value||'[]');return Array.isArray(v)?v:[]}catch{return []}}
function relationField(property,value='',linked=[],level='Opcional'){
 const selected=getRelationList(linked),targets=relationTargets[property]||[];
 const pills=selected.map(x=>'<span class="relation-chip">'+esc(x.title)+' <small>'+esc(x.template||x.cls)+'</small> <button type="button" data-relation-remove="'+x.id+'" aria-label="Remover relação">×</button></span>').join('');
 return '<div class="field relation-field" data-relation-field="'+property+'"><label>'+esc(propLabels[property]||property)+' <code>'+property+'</code> <span class="tag '+(level==='Obrigatório'?'red':level==='Recomendado'?'gold':'')+'">'+level+'</span></label><textarea name="'+property+'" class="relation-manual" placeholder="Digite o valor manualmente...">'+esc(value)+'</textarea><small>Você pode preencher manualmente ou vincular um recurso cadastrado. As duas formas podem ser usadas juntas.</small><input type="hidden" name="relation__'+property+'" value="'+esc(JSON.stringify(selected))+'"><div class="relation-selected">'+(pills||'<small class="relation-empty">Nenhum recurso relacionado.</small>')+'</div><button type="button" class="btn relation-add" data-relation-add="'+property+'"><span aria-hidden="true">＋</span> Relacionar recurso</button><div class="relation-picker" hidden><input type="search" class="relation-search" placeholder="Buscar recurso cadastrado..."><div class="relation-options"></div><small>Classes aceitas: '+targets.map(esc).join(', ')+'</small></div></div>';
}
function refreshRelationField(box,property){
 const hidden=box.querySelector('input[type=hidden]'),search=box.querySelector('.relation-search'),options=box.querySelector('.relation-options');
 const targets=relationTargets[property]||[],selected=getRelationList(hidden.value);
 const q=(search.value||'').trim().toLocaleLowerCase('pt-BR');
 const candidates=db.items.filter(item=>targets.includes(item.template)&&((item.title||'').toLocaleLowerCase('pt-BR').includes(q)||(item.identifier||'').toLocaleLowerCase('pt-BR').includes(q)));
 options.innerHTML=candidates.length?candidates.map(item=>'<label class="relation-option"><input type="checkbox" data-relation-id="'+item.id+'" '+(selected.some(x=>String(x.id)===String(item.id))?'checked':'')+'><span><b>'+esc(item.title)+'</b><small>'+esc(item.template)+' · '+esc(item.identifier||'sem identificador')+'</small></span></label>').join(''):'<p class="relation-empty">Nenhum recurso compatível encontrado. Cadastre primeiro o recurso em Itens.</p>';
}
function bindRelationFields(root){
 root.querySelectorAll('[data-relation-field]').forEach(box=>{
  const removeSelected=btn=>{const hidden=box.querySelector('input[type=hidden]'),next=getRelationList(hidden.value).filter(x=>String(x.id)!==String(btn.dataset.relationRemove));hidden.value=JSON.stringify(next);btn.closest('.relation-chip').remove();if(!next.length)box.querySelector('.relation-selected').innerHTML='<small class="relation-empty">Nenhum recurso relacionado.</small>'};
  box.querySelectorAll('[data-relation-remove]').forEach(btn=>btn.onclick=()=>removeSelected(btn));
  const property=box.dataset.relationField,hidden=box.querySelector('input[type=hidden]'),search=box.querySelector('.relation-search');
  box.querySelector('[data-relation-add]').onclick=()=>{const picker=box.querySelector('.relation-picker');picker.hidden=!picker.hidden;if(!picker.hidden)refreshRelationField(box,property)};
  search.oninput=()=>refreshRelationField(box,property);
  box.querySelector('.relation-options').onchange=e=>{
   const cb=e.target.closest('[data-relation-id]');if(!cb)return;
   const item=db.items.find(x=>String(x.id)===String(cb.dataset.relationId));if(!item)return;
   let list=getRelationList(hidden.value);
   list=cb.checked?[...list.filter(x=>String(x.id)!==String(item.id)),{id:item.id,title:item.title,template:item.template,cls:item.cls}]:list.filter(x=>String(x.id)!==String(item.id));
   hidden.value=JSON.stringify(list);
   box.querySelector('.relation-selected').innerHTML=list.length?list.map(x=>'<span class="relation-chip">'+esc(x.title)+' <small>'+esc(x.template)+'</small> <button type="button" data-relation-remove="'+x.id+'" aria-label="Remover relação">×</button></span>').join(''):'<small class="relation-empty">Nenhum recurso relacionado.</small>';
   box.querySelectorAll('[data-relation-remove]').forEach(btn=>btn.onclick=()=>removeSelected(btn));
  };
 });
}

const defaults=()=>({items:[],media:[],sets:[{id:1,title:'Estácio 100 Anos',description:'Conjunto de itens de publicação do projeto.'}],templates:templates.map(t=>({...t})),vocabularies:vocabNames.map((name,i)=>({id:i+1,name,terms:[]})),sites:[{id:1,title:'Memorável Samba · Treinamento',slug:'memoravel-samba-treinamento',theme:'Default',pages:['Início','Explorar acervo','Documentos','Pessoas e instituições','Eventos e histórias','Linha do tempo','Mapa','Conexões','Sobre o projeto']}],users:[{id:1,name:'Administrador de treinamento',email:'admin@treinamento.local',role:'Global Admin',active:true}],modules:moduleCatalog.map(m=>({name:m[0],description:m[1],detail:m[2],installed:['Collecting','Mapping','Timeline','ValueSuggest','CustomVocab','CSV Import','LOA / GraphDB'].includes(m[0])})),jobs:[],assets:[],exerciseDone:[]});
let db=load(),page='items',editing=null,searchTerm='';
function load(){try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}'),base=defaults(),merged={...base,...saved};if((saved.schemaVersion||0)<2){merged.templates=base.templates;merged.schemaVersion=2;}return merged}catch(e){return {...defaults(),schemaVersion:2}}}
function save(){db.schemaVersion=2;localStorage.setItem(KEY,JSON.stringify(db))}
function openMediaDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open('labogad-training-media',1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('files'))req.result.createObjectStore('files',{keyPath:'id'})};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function storeMediaFile(file,record){const database=await openMediaDB();return new Promise((resolve,reject)=>{const tx=database.transaction('files','readwrite');tx.objectStore('files').put({id:record.id,blob:file,name:file.name,type:file.type,size:file.size});tx.oncomplete=()=>{database.close();resolve()};tx.onerror=()=>{database.close();reject(tx.error)}})}
async function readMediaFile(id){const database=await openMediaDB();return new Promise((resolve,reject)=>{const tx=database.transaction('files','readonly'),req=tx.objectStore('files').get(id);req.onsuccess=()=>{database.close();resolve(req.result||null)};req.onerror=()=>{database.close();reject(req.error)}})}
async function deleteMediaFile(id){const database=await openMediaDB();return new Promise((resolve,reject)=>{const tx=database.transaction('files','readwrite');tx.objectStore('files').delete(id);tx.oncomplete=()=>{database.close();resolve()};tx.onerror=()=>{database.close();reject(tx.error)}})}
function formatBytes(n){return n<1024*1024?(n/1024).toFixed(0)+' KB':(n/1024/1024).toFixed(1)+' MB'}

const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now()+Math.floor(Math.random()*10000),today=()=>new Date().toLocaleDateString('pt-BR');
function go(p){page=p;editing=null;document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===p));render()}
function title(t){$('#pageTitle').textContent=t}
function intro(h,d,action,label){return '<div class="page-intro"><div><h2>'+h+'</h2><p>'+d+'</p></div>'+(action?'<button class="btn primary" id="primaryAction">'+(label||'Adicionar')+'</button>':'')+'</div>'}
function metric(label,value,note){return '<div class="card"><div class="metric-label">'+label+'</div><div class="metric-value">'+value+'</div><div class="metric-note">'+note+'</div></div>'}
function table(headers,rows){return '<div class="table-wrap"><table><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+(rows||'<tr><td colspan="'+headers.length+'" class="empty">Nenhum registro encontrado.</td></tr>')+'</tbody></table></div>'}
function modal(content){$('#modalRoot').innerHTML='<div class="modal-backdrop" id="backdrop"><div class="modal">'+content+'</div></div>';$('#backdrop').addEventListener('click',e=>{if(e.target.id==='backdrop')closeModal()})}
function closeModal(){$('#modalRoot').innerHTML=''}
function field(label,name,value='',opts={}){let input=opts.options?'<select name="'+name+'" '+(opts.required?'required':'')+'>'+opts.options.map(o=>'<option '+(o===value?'selected':'')+'>'+esc(o)+'</option>').join('')+'</select>':opts.textarea?'<textarea name="'+name+'" '+(opts.required?'required':'')+'>'+esc(value)+'</textarea>':'<input name="'+name+'" value="'+esc(value)+'" '+(opts.required?'required':'')+' '+(opts.placeholder?'placeholder="'+esc(opts.placeholder)+'"':'')+'>';return '<div class="field '+(opts.wide?'wide':'')+'"><label>'+label+(opts.required?' *':'')+'</label>'+input+(opts.help?'<small>'+opts.help+'</small>':'')+'</div>'}
function showForm(kind,obj={}){const isItem=kind==='item',isTemplate=kind==='template',isSite=kind==='site',isSet=kind==='set',isUser=kind==='user',isVocab=kind==='vocab';
let body='',heading='';
if(isItem){heading=obj.id?'Edit item':'Add item';const t=db.templates.find(x=>x.name===obj.template)||db.templates[0];body='<div class="form-grid">'+field('Resource template','template',obj.template||t.name,{options:db.templates.map(t=>t.name),wide:true,required:true})+field('Visibility','visibility',obj.visibility||'Privado',{options:['Privado','Público']})+'</div><div class="notice"><strong>Modelo selecionado: '+esc(t.name)+' · '+esc(t.cls)+'</strong>Campos obrigatórios definidos pela Cartilha LABOGAD estão marcados. A exigência é metodológica do projeto, não uma regra universal do RiC.</div><div id="dynamicFields">'+(t.fields||[]).map(p=>field((propLabels[p]||p)+' <code>'+p+'</code>',p,obj.values?.[p]||'',{required:t.required.includes(p),wide:['rico:scopeAndContent','rico:history','rico:generalDescription','rico:structure','rico:integrityNote','rico:authenticityNote'].includes(p)})).join('')+'</div><section class="form-section"><h3>Media · Representação digital</h3><p class="sub">Anexe fotografias, recortes de jornal digitalizados ou PDFs a este item. Os arquivos ficam armazenados neste navegador, separados dos metadados descritivos.</p><div class="field wide"><label for="itemMediaFiles">Adicionar arquivos de mídia</label><input id="itemMediaFiles" name="itemMediaFiles" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" multiple><small>Formatos aceitos: JPG, PNG, WebP e PDF. Até 10 MB por arquivo. Para cada arquivo, informe os metadados de sua representação no modelo Instantiation quando necessário.</small></div><div id="itemMediaPreview" class="media-preview-grid"><small>Nenhuma mídia selecionada.</small></div><div id="itemMediaExisting" class="media-attachments">'+(obj.media||[]).map(mid=>{const m=db.media.find(x=>x.id===mid);return m?'<div class="media-attachment"><span>▧</span><span><b>'+esc(m.name)+'</b><small>'+esc(m.type)+' · '+formatBytes(m.size)+'</small></span></div>':''}).join('')+'</div></section>'}
if(isTemplate){heading=obj.id?'Editar modelo':'Novo modelo de recurso';body='<div class="form-grid">'+field('Nome','name',obj.name||'',{required:true})+field('Classe RiC-O','cls',obj.cls||'',{required:true})+'</div><p class="sub">Selecione as propriedades que deverão aparecer no formulário.</p><div class="grid two">'+templates.flatMap(t=>t.fields).filter((p,i,a)=>a.indexOf(p)===i).map(p=>'<label class="check-row"><input type="checkbox" name="props" value="'+p+'" '+((obj.fields||[]).includes(p)?'checked':'')+'> '+esc(propLabels[p]||p)+' <small>'+p+'</small></label>').join('')+'</div>'}
if(isSet){heading=obj.id?'Editar conjunto':'Novo conjunto de itens';body=field('Título','title',obj.title||'',{required:true})+field('Descrição','description',obj.description||'',{textarea:true})}
if(isSite){heading=obj.id?'Editar site':'Adicionar site';body=field('Título do site','title',obj.title||'',{required:true})+field('Slug','slug',obj.slug||'')+field('Tema','theme',obj.theme||'Default',{options:['Default','Foundation','Freedom','Center Row']})}
if(isUser){heading=obj.id?'Editar usuário':'Adicionar usuário';body='<div class="form-grid">'+field('Nome','name',obj.name||'',{required:true})+field('E-mail','email',obj.email||'',{required:true})+field('Perfil','role',obj.role||'Researcher',{options:['Global Admin','Supervisor','Editor','Reviewer','Researcher','Viewer']})+field('Status','active',obj.active===false?'Inativo':'Ativo',{options:['Ativo','Inativo']})+'</div><div class="notice">Contas e permissões são apenas simuladas. Nenhum usuário real será criado.</div>'}
if(isVocab){heading=obj.id?'Editar vocabulário':'Novo vocabulário';body=field('Nome do vocabulário','name',obj.name||'',{required:true})+field('Termos (um por linha)','terms',(obj.terms||[]).join('\n'),{textarea:true})}
modal('<div class="modal-head"><h2>'+heading+'</h2><button id="closeModal">×</button></div><form id="editForm">'+body+'<div class="modal-foot"><button type="button" class="btn" id="cancelModal">Cancelar</button><button class="btn primary">Salvar</button></div></form>');
$('#closeModal').onclick=closeModal;$('#cancelModal').onclick=closeModal;
if(isItem){
 const previewBox=$('#itemMediaPreview');
 const renderPreview=async()=>{
  const files=[...($('#itemMediaFiles')?.files||[])];
  let cards=files.map(file=>{const url=URL.createObjectURL(file);return '<div class="media-preview-card">'+(file.type.startsWith('image/')?'<img src="'+url+'" alt="">':'<div class="pdf-preview">PDF</div>')+'<b>'+esc(file.name)+'</b><small>'+formatBytes(file.size)+'</small></div>'}).join('');
  for(const mid of (obj.media||[])){const rec=await readMediaFile(mid).catch(()=>null);if(rec){const url=URL.createObjectURL(rec.blob);cards+='<div class="media-preview-card">'+(rec.type.startsWith('image/')?'<img src="'+url+'" alt="">':'<div class="pdf-preview">PDF</div>')+'<b>'+esc(rec.name)+'</b><small>Já anexado · '+formatBytes(rec.size)+'</small></div>'}}
  previewBox.innerHTML=cards||'<small>Nenhuma mídia selecionada.</small>';
 };
 $('#itemMediaFiles').addEventListener('change',renderPreview);
 renderPreview();

 const templateSelect=$('#editForm [name="template"]');
 const refreshResourceFields=()=>{
  const selected=db.templates.find(x=>x.name===templateSelect.value)||db.templates[0];
  const values=obj.values||{};
  $('#dynamicFields').innerHTML=(selected.fields||[]).map(p=>{
   const level=(selected.required||[]).includes(p)?'Obrigatório':(selected.recommended||[]).includes(p)?'Recomendado':'Opcional';
   const label=(propLabels[p]||p)+' <code>'+p+'</code> <span class="tag '+(level==='Obrigatório'?'red':level==='Recomendado'?'gold':'')+'">'+level+'</span>';
   return relationTargets[p]?relationField(p,Array.isArray(values[p])?'':(values[p]||''),obj.relations?.[p]|| (Array.isArray(values[p])?values[p]:[]),level):field(label,p,values[p]||'',{required:(selected.required||[]).includes(p),wide:['rico:scopeAndContent','rico:history','rico:generalDescription','rico:structure','rico:integrityNote','rico:authenticityNote'].includes(p)});
  }).join('');
  bindRelationFields($('#dynamicFields'));
 };
 templateSelect.addEventListener('change',refreshResourceFields);
 refreshResourceFields();
}
$('#editForm').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.currentTarget),id=obj.id||uid();
if(isItem){const name=f.get('template'),t=db.templates.find(x=>x.name===name)||db.templates[0],values={},relations={};t.fields.forEach(p=>{values[p]=String(f.get(p)||'').trim();if(relationTargets[p])relations[p]=getRelationList(f.get('relation__'+p))});const missing=t.required.filter(p=>relationTargets[p]?(!values[p]&&!relations[p]?.length):!values[p]);if(missing.length){alert('Preencha os campos obrigatórios deste Resource Template: '+missing.join(', '));return;}const selectedFiles=[...($('#itemMediaFiles')?.files||[])];const mediaIds=[...(obj.media||[])];for(const file of selectedFiles){if(!['image/jpeg','image/png','image/webp','application/pdf'].includes(file.type)){alert('Formato não aceito: '+file.name);return}if(file.size>10*1024*1024){alert('O arquivo '+file.name+' ultrapassa o limite de 10 MB.');return}}try{for(const file of selectedFiles){const mediaId=uid();const meta={id:mediaId,name:file.name,type:file.type,size:file.size,itemId:id,itemTitle:values['rico:title']||values['rico:name']||name,created:today()};await storeMediaFile(file,meta);db.media.push(meta);mediaIds.push(mediaId)}}catch(err){alert('Não foi possível armazenar a mídia neste navegador. Verifique o espaço disponível.');return}const displayTitle=values['rico:title']||values['rico:name']||values['rico:expressedDate']||name;const v={id,title:displayTitle,identifier:values['rico:identifier']||'',template:name,cls:t.cls,visibility:f.get('visibility'),values,relations,media:mediaIds,created:obj.created||today()};upsert('items',v)}
if(isTemplate){const v={id,name:f.get('name'),cls:f.get('cls'),fields:[...e.currentTarget.querySelectorAll('[name=props]:checked')].map(x=>x.value),required:obj.required||[]};upsert('templates',v)}
if(isSet)upsert('sets',{id,title:f.get('title'),description:f.get('description')});
if(isSite)upsert('sites',{...obj,id,title:f.get('title'),slug:f.get('slug'),theme:f.get('theme'),pages:obj.pages||['Início']});
if(isUser)upsert('users',{id,name:f.get('name'),email:f.get('email'),role:f.get('role'),active:f.get('active')==='Ativo'});
if(isVocab)upsert('vocabularies',{id,name:f.get('name'),terms:f.get('terms').split('\n').map(x=>x.trim()).filter(Boolean)});
save();closeModal();render();};
}
function upsert(k,v){const i=db[k].findIndex(x=>x.id===v.id);if(i<0)db[k].push(v);else db[k][i]=v}
function remove(k,id){if(confirm('Excluir este registro somente do ambiente de treinamento?')){db[k]=db[k].filter(x=>x.id!==id);save();render()}}
function listRows(k,cols){return db[k].map(x=>'<tr>'+cols(x).map(c=>'<td>'+c+'</td>').join('')+'<td>'+(k==='items'?'<button class="btn small" data-print="'+x.id+'">Imprimir ficha</button> ':'')+'<button class="btn small" data-edit="'+k+':'+x.id+'">Editar</button> <button class="btn small danger" data-del="'+k+':'+x.id+'">Excluir</button></td></tr>').join('')}

async function printItemSheet(itemId){
 const item=db.items.find(x=>x.id===itemId);if(!item)return;
 const win=window.open('','_blank');if(!win){alert('Permita janelas pop-up para imprimir a ficha.');return}
 const t=db.templates.find(x=>x.name===item.template)||{fields:Object.keys(item.values||{}),required:[]};
 const rows=(t.fields||[]).filter(p=>{const val=item.values&&item.values[p],rel=item.relations&&item.relations[p]||(Array.isArray(val)?val:[]);return Boolean((!Array.isArray(val)&&String(val||'').trim())||getRelationList(rel).length)}).map(p=>{const manual=Array.isArray(item.values&&item.values[p])?'':String(item.values&&item.values[p]||'');const linked=getRelationList(item.relations&&item.relations[p]||(Array.isArray(item.values&&item.values[p])?item.values[p]:[]));const content=[manual?esc(manual).split(String.fromCharCode(10)).join('<br>'):'',linked.length?'<div><b>Recursos vinculados:</b> '+linked.map(x=>esc(x.title)+' ('+esc(x.template||x.cls)+')').join('; ')+'</div>':''].filter(Boolean).join('<hr>');return '<tr><td><b>'+esc(propLabels[p]||p)+'</b><small><code>'+esc(p)+'</code></small></td><td>'+content+'</td><td>'+((t.required||[]).includes(p)?'Obrigatório · LABOGAD':'Não indicado como obrigatório no formulário')+'</td></tr>'}).join('');
 const mediaRows=(item.media||[]).map(mid=>{const m=db.media.find(x=>x.id===mid);return m?'<tr><td>'+esc(m.name||m.identifier||'Arquivo')+'</td><td>'+esc(m.type||'')+'</td><td>'+formatBytes(m.size||0)+'</td></tr>':''}).join('');
 const meta=[['Resource template',item.template],['Resource class',item.cls],['Visibility',item.visibility],['Created',item.created]];
 let html='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Ficha de item</title><style>body{font:12px Arial;color:#243746;margin:28px}h1{font-size:21px;color:#382078}h2{font-size:15px;color:#382078;margin-top:24px}table{width:100%;border-collapse:collapse;margin-top:8px}td,th{border:1px solid #dce3e8;padding:8px;text-align:left;vertical-align:top}th{background:#f2f0f8}td small{display:block;color:#667785;margin-top:4px}.meta{display:grid;grid-template-columns:1fr 1fr;gap:8px}.meta div{border:1px solid #dce3e8;padding:8px}.meta small{display:block;color:#667785}button{margin-bottom:16px}@media print{button{display:none}body{margin:12mm}tr{break-inside:avoid}}</style></head><body>';
 html+='<button onclick="window.print()">Imprimir / Salvar em PDF</button><h1>Ficha de descrição do item</h1><p>LABOGAD - Ambiente de Treinamento · Rascunho para transcrição no Omeka S</p><h2>Identificação</h2><div class="meta">';
 html+=meta.map(x=>'<div><small>'+x[0]+'</small><b>'+esc(x[1]||'—')+'</b></div>').join('');
 html+='</div><h2>Propriedades preenchidas</h2><table><tr><th>Propriedade</th><th>Valor informado</th><th>Validação LABOGAD</th></tr>'+(rows||'<tr><td colspan="3">Nenhuma propriedade preenchida.</td></tr>')+'</table><h2>Mídias vinculadas</h2><table><tr><th>Arquivo</th><th>Formato</th><th>Tamanho</th></tr>'+(mediaRows||'<tr><td colspan="3">Nenhuma mídia anexada.</td></tr>')+'</table>';
 html+='<h2>Conferência antes do cadastro no Omeka S</h2><p>Responsável pela revisão: __________________________________ Data: ____/____/________</p><p>Observações / ajustes: _____________________________________________________________________</p><p>__________________________________________________________________________________________</p><p><small>Documento de apoio gerado a partir dos dados preenchidos no simulador. Não é uma exportação Omeka S nem substitui a revisão dos metadados e dos direitos de uso.</small></p></body></html>';
 win.document.open();win.document.write(html);win.document.close();
}
function bindRows(){document.querySelectorAll('[data-print]').forEach(b=>b.onclick=()=>printItemSheet(Number(b.dataset.print)));document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{const [k,id]=b.dataset.edit.split(':');showForm(({items:'item',templates:'template',sets:'set',sites:'site',users:'user',vocabularies:'vocab'})[k],db[k].find(x=>x.id==id))});document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const [k,id]=b.dataset.del.split(':');remove(k,+id)})}

async function loadScriptOnce(src,id){if(document.getElementById(id))return;await new Promise((resolve,reject)=>{const s=document.createElement('script');s.id=id;s.src=src;s.onload=resolve;s.onerror=()=>reject(new Error('Não foi possível carregar a biblioteca '+id));document.head.appendChild(s)})}
async function bindDocumentAnalysis(){
 const input=$('#analysisPdf'),button=$('#runAnalysis'),status=$('#analysisStatus'),results=$('#analysisResults');
 if(!input||!button)return;
 let chosen=null,analysis=null;
 input.onchange=()=>{chosen=input.files?.[0]||null;button.disabled=!chosen;status.textContent=chosen?chosen.name+' · '+formatBytes(chosen.size):'Aguardando arquivo.';results.innerHTML='';analysis=null};
 button.onclick=async()=>{
  if(!chosen)return;
  button.disabled=true;status.textContent='Preparando leitura do PDF…';results.innerHTML='';
  try{
   await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','labogad-pdfjs');
   const pdfjs=window.pdfjsLib;if(!pdfjs)throw new Error('PDF.js não foi inicializado.');
   pdfjs.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
   const bytes=await chosen.arrayBuffer(),pdf=await pdfjs.getDocument({data:bytes}).promise;
   const pages=[];let totalChars=0;
   for(let n=1;n<=pdf.numPages;n++){
    status.textContent='Extraindo texto da página '+n+' de '+pdf.numPages+'…';
    const p=await pdf.getPage(n),content=await p.getTextContent();
    const text=content.items.map(x=>x.str||'').join(' ').replace(/\s+/g,' ').trim();
    pages.push({page:n,text});totalChars+=text.length;
   }
   if(totalChars<80){
    status.textContent='Pouco texto encontrado. Iniciando OCR local…';
    await loadScriptOnce('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js','labogad-tesseract');
    if(!window.Tesseract)throw new Error('Tesseract.js não foi inicializado.');
    const worker=await window.Tesseract.createWorker('por+eng',1,{logger:m=>{if(m.status)status.textContent='OCR: '+m.status+(m.progress?' '+Math.round(m.progress*100)+'%':'')}});
    try{
     for(let n=1;n<=pdf.numPages;n++){
      status.textContent='OCR local da página '+n+' de '+pdf.numPages+'…';
      const p=await pdf.getPage(n),viewport=p.getViewport({scale:1.6}),canvas=document.createElement('canvas');
      canvas.width=viewport.width;canvas.height=viewport.height;
      await p.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
      const out=await worker.recognize(canvas);pages[n-1].text=out.data.text||'';canvas.width=canvas.height=1;
     }
    }finally{await worker.terminate()}
   }
   const full=pages.map(p=>p.text).join('\n').trim();
   if(!full)throw new Error('Não foi possível extrair texto. Verifique se o PDF está legível.');
   analysis=classifyDocument(full,pages,chosen.name);
   const escapedText=esc(full.slice(0,12000));
   results.innerHTML='<div class="panel analysis-results"><div class="analysis-result-head"><div><h3>2. Resultado da leitura</h3><p class="sub">'+pdf.numPages+' página(s) · '+(totalChars>=80?'texto extraído do PDF':'OCR executado no navegador')+'</p></div><span class="tag gold">Sugestão, não decisão</span></div><div class="analysis-grid"><div><small>Classe sugerida</small><b>'+esc(analysis.template)+'</b><span>'+esc(analysis.classUri)+'</span></div><div><small>Confiança heurística</small><b>'+analysis.confidence+'%</b><span>Baseada em palavras-chave e padrões</span></div></div><p><b>Justificativa:</b> '+esc(analysis.reason)+'</p><p><b>Possíveis alternativas:</b> '+esc(analysis.alternatives.join(', ')||'Nenhuma identificada')+'</p><div class="analysis-fields"><h4>Elementos identificados</h4>'+analysis.candidates.map(x=>'<div class="analysis-field"><span>'+esc(x.label)+'</span><b>'+esc(x.value)+'</b><small>Página(s): '+esc(x.pages.join(', ')||'Não identificada')+'</small></div>').join('')+'</div><div class="field"><label for="analysisTitle">Título para o cadastro</label><input id="analysisTitle" value="'+esc(analysis.values['rico:title']||'')+'"></div><div class="field"><label for="analysisScope">Resumo / âmbito e conteúdo sugerido</label><textarea id="analysisScope">'+esc(analysis.values['rico:scopeAndContent']||'')+'</textarea><small>Texto extraído ou resumo mecânico inicial; revise antes de utilizar.</small></div><details><summary>Visualizar texto extraído</summary><pre class="analysis-text">'+escapedText+'</pre></details><div class="actions analysis-actions"><button class="btn primary" id="useAnalysis">Revisar no formulário de Item</button><button class="btn" id="downloadText">Baixar texto extraído (.txt)</button></div></div>';
   $('#useAnalysis').onclick=()=>{const values={...analysis.values,'rico:title':$('#analysisTitle').value.trim(),'rico:scopeAndContent':$('#analysisScope').value.trim()};showForm('item',{template:analysis.template,values,visibility:'Privado'})};
   $('#downloadText').onclick=()=>{const blob=new Blob([full],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=chosen.name.replace(/\.pdf$/i,'')+'.txt';a.click();URL.revokeObjectURL(url)};
   status.textContent='Análise concluída. Revise as sugestões antes de transferir.';
  }catch(err){status.textContent='Falha na análise.';results.innerHTML='<div class="notice"><strong>Não foi possível concluir a leitura</strong>'+esc(err.message||String(err))+'</div>'}
  finally{button.disabled=!chosen}
 };
}
function classifyDocument(text,pages,filename){
 const norm=text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const rules=[
  {name:'Record',uri:'rico:Record',terms:['documento','oficio','memorando','carta','relatorio','ata','edital','jornal','materia','sinopse','cartaz','fotografia','correspondencia'],why:'O texto apresenta indícios de conteúdo documental ou de registro de atividade.'},
  {name:'Event',uri:'rico:Event',terms:['carnaval','desfile','festival','inauguracao','apresentacao','evento','cerimonia'],why:'Foram encontrados termos que podem indicar um acontecimento.'},
  {name:'Person',uri:'rico:Person',terms:['nascido','nascida','falecido','biografia','entrevistado','entrevistada'],why:'Foram encontrados marcadores biográficos ou de identificação de pessoa.'},
  {name:'CorporateBody',uri:'rico:CorporateBody',terms:['associacao','escola de samba','instituicao','empresa','organizacao','fundacao'],why:'Foram encontrados termos que podem indicar uma organização.'},
  {name:'Place',uri:'rico:Place',terms:['bairro','municipio','cidade','rua','praca','endereco','localizado em'],why:'Foram encontrados termos que podem indicar um lugar.'},
  {name:'Activity',uri:'rico:Activity',terms:['producao','organizacao','gestao','atividade','construcao','restauracao'],why:'Foram encontrados termos que podem indicar uma atividade.'}
 ];
 const scored=rules.map(r=>({...r,score:r.terms.reduce((n,t)=>n+(norm.includes(t)?1:0),0)})).sort((a,b)=>b.score-a.score);
 const best=scored[0].score?scored[0]:scored.find(x=>x.name==='Record');
 const confidence=Math.min(92,Math.round(35+best.score*12));
 const candidates=[];
 const add=(label,value,rx)=>{const m=[...text.matchAll(rx)].slice(0,5);if(m.length)candidates.push({label,value:m.map(x=>x[0]).join('; '),pages:[...new Set(m.map(x=>{const pos=x.index||0,part=text.slice(0,pos);return (part.match(/\n/g)||[]).length+1}))]})};
 const titleLine=text.split(/\n+/).map(x=>x.trim()).find(x=>x.length>8&&x.length<180);
 if(titleLine)candidates.push({label:'Possível título',value:titleLine,pages:[1]});
 add('Datas', '', /\b\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}\b/g);
 add('Códigos / identificadores','',/\b[A-Z]{1,5}[-/][A-Z0-9-]{3,}\b/g);
 const date=(text.match(/\b\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}\b/)||[])[0];
 const title=titleLine||filename.replace(/\.pdf$/i,'');
 const snippet=text.replace(/\s+/g,' ').slice(0,900);
 return {template:best.name,classUri:best.uri,confidence,reason:best.why,alternatives:scored.filter(x=>x.name!==best.name&&x.score>0).slice(0,2).map(x=>x.name),candidates,values:{'rico:title':title,'rico:scopeAndContent':snippet,'rico:creationDate':date||''}};
}
function render(){const v=$('#view');let html='';
if(page==='analysis'){title('Análise documental');html=intro('Análise documental','Leitura e identificação assistida por regras locais. Nenhum serviço de IA é utilizado.')+
'<div class="notice"><strong>Privacidade e limites</strong>O PDF é processado no navegador. A extração de texto e o OCR usam bibliotecas carregadas no momento da análise; o conteúdo não é enviado a um serviço de IA. A classificação é heurística e precisa de validação humana.</div>'+
'<div class="panel analysis-panel"><h3>1. Envie um documento PDF</h3><p class="sub">PDF pesquisável ou digitalizado. Para OCR, selecione páginas escaneadas quando solicitado.</p><div class="field"><label for="analysisPdf">Arquivo PDF</label><input type="file" id="analysisPdf" accept="application/pdf,.pdf"><small>O processamento ocorre nesta aba. Arquivos grandes podem exigir mais memória do dispositivo.</small></div><div class="actions"><button class="btn primary" id="runAnalysis" disabled>Analisar documento</button><span id="analysisStatus" class="analysis-status">Aguardando arquivo.</span></div></div><div id="analysisResults"></div>';
}
else if(page==='dashboard'){title('Painel administrativo');html='<div class="page-intro"><div><h2>Bem-vindo ao Omeka S</h2><p>Este ambiente reproduz operações administrativas para prática, sem conexão com repositório de produção.</p></div><span class="tag green">Dados isolados</span></div><div class="grid cards">'+metric('ITENS',db.items.length,'Recursos descritos')+metric('MÍDIAS',db.media.length,'Arquivos simulados')+metric('CONJUNTOS DE ITENS',db.sets.length,'Agrupamentos de publicação')+metric('MODELOS DE RECURSO',db.templates.length,'Modelos de descrição')+'</div><div class="grid two" style="margin-top:14px"><div class="panel"><h3>Gerenciar recursos</h3><p class="sub">Acesso rápido às áreas principais.</p><div class="list">'+[['items','Itens','Criar e descrever recursos'],['sets','Conjuntos de itens','Agrupar itens para publicação'],['vocabularies','Vocabulários','Consultar termos controlados'],['templates','Modelos de recurso','Definir campos e classes']].map(x=>'<div class="list-row"><div class="resource-icon">▧</div><div class="grow"><b>'+x[1]+'</b><small>'+x[2]+'</small></div><button class="btn small" data-go="'+x[0]+'">Abrir</button></div>').join('')+'</div></div><div class="panel"><h3>Gerenciar sites</h3><p class="sub">Sites independentes podem compartilhar os mesmos recursos.</p>'+db.sites.map(s=>'<div class="list-row"><div class="resource-icon">▣</div><div class="grow"><b>'+esc(s.title)+'</b><small>/s/'+esc(s.slug)+'</small></div><button class="btn small" data-go="sites">Administrar</button></div>').join('')+'</div></div><div class="notice"><strong>Importante · ambiente de treinamento</strong>Os registros ficam apenas no armazenamento local deste navegador. Não existe sincronização com Firebase, API do Omeka S ou acervo real. O botão “Reiniciar treinamento” apaga somente os dados desta simulação.</div>'}
if(page==='items'){title('Itens');html=intro('Itens','Gerencie os recursos descritivos da instalação simulada.',true,'Adicionar item')+'<div class="toolbar"><input id="filter" placeholder="Pesquisar título ou identificador"><span class="count">'+db.items.length+' itens</span></div>'+table(['Título','Modelo','Classe','Código','Visibilidade','Ações'],listRows('items',x=>['<strong>'+esc(x.title)+'</strong>','<span class="tag">'+esc(x.template)+'</span>',esc(x.cls),esc(x.identifier),'<span class="tag '+(x.visibility==='Público'?'green':'gold')+'">'+x.visibility+'</span>']))}
if(page==='media'){title('Mídias');html=intro('Mídias','Representações digitais anexadas aos itens. Os arquivos são mantidos no armazenamento local deste navegador.')+'<div class="notice"><strong>Armazenamento local</strong>Os arquivos não são enviados a um servidor nem sincronizados com outros dispositivos. Limpar os dados do navegador pode apagá-los.</div>'+table(['Arquivo','Formato','Tamanho','Item relacionado','Data'],db.media.map(m=>'<tr><td><strong>'+esc(m.name||m.identifier)+'</strong></td><td>'+esc(m.type||m.extent||'—')+'</td><td>'+formatBytes(m.size||0)+'</td><td>'+esc(m.itemTitle||'Sem item relacionado')+'</td><td>'+esc(m.created||m.date||'—')+'</td></tr>').join(''))}
if(page==='sets'){title('Conjuntos de itens');html=intro('Conjuntos de itens','Agrupamentos usados para organizar e publicar itens em sites.',true,'Adicionar conjunto')+table(['Título','Descrição','Itens','Ações'],listRows('sets',x=>['<strong>'+esc(x.title)+'</strong>',esc(x.description),db.items.filter(i=>(i.sets||[]).includes(x.id)).length]))}
if(page==='templates'){title('Modelos de recurso');html=intro('Modelos de recurso','Conjuntos de propriedades predefinidas que orientam a descrição dos recursos.',true,'Adicionar modelo')+table(['Nome','Classe','Propriedades','Ações'],listRows('templates',x=>['<strong>'+esc(x.name)+'</strong>',esc(x.cls),x.fields.length]))}
if(page==='vocabularies'){title('Vocabulários');html=intro('Vocabulários','Listas de termos controlados adotadas pela Cartilha LABOGAD.',true,'Adicionar vocabulário')+table(['Vocabulário','Prefixo','Termos','Ações'],listRows('vocabularies',x=>['<strong>'+esc(x.name)+'</strong>','projeto:',x.terms.length]))}
if(page==='sites'){title('Sites');html=intro('Sites','Gerencie sites independentes que utilizam os recursos compartilhados da instalação.',true,'Adicionar site')+table(['Título','Endereço simulado','Tema','Páginas','Ações'],listRows('sites',x=>['<strong>'+esc(x.title)+'</strong>','/s/'+esc(x.slug),esc(x.theme),x.pages.length]))}
if(page==='users'){title('Usuários');html=intro('Usuários','Simulação de usuários e perfis de acesso da instalação.',true,'Adicionar usuário')+table(['Nome','E-mail','Perfil','Status','Ações'],listRows('users',x=>['<strong>'+esc(x.name)+'</strong>',esc(x.email),esc(x.role),'<span class="tag '+(x.active?'green':'red')+'">'+(x.active?'Ativo':'Inativo')+'</span>']))}
if(page==='modules'){title('Módulos');html=intro('Módulos','Complementos que ampliam as funcionalidades administrativas e públicas.')+'<div class="grid two">'+db.modules.map(m=>'<div class="module-card"><span class="tag '+(m.installed?'green':'gold')+'">'+(m.installed?'Instalado na simulação':'Não instalado')+'</span><h3>'+esc(m.name)+'</h3><p>'+esc(m.description)+' '+esc(m.detail)+'</p><button class="btn small" data-module="'+esc(m.name)+'">'+(m.installed?'Desativar simulação':'Simular instalação')+'</button></div>').join('')+'</div><div class="notice"><strong>Limite da simulação</strong>O estado instalado/desinstalado é didático. Não instala código PHP nem altera uma instalação real do Omeka S.</div>'}
if(page==='jobs'){title('Tarefas');html=intro('Tarefas','Acompanhe tarefas em execução no ambiente simulado.')+'<div class="empty"><b>Nenhuma tarefa em execução</b>O manual informa que esta área exibe tarefas enquanto estão em execução.</div>'}
if(page==='settings'){title('Configurações');html=intro('Configurações','Preferências simuladas da instalação.')+'<div class="panel"><h3>Configurações gerais</h3><div class="form-grid">'+field('Nome da instalação','installation','Omeka S · LABOGAD')+field('Idioma','language','Português (Brasil)',{options:['Português (Brasil)','English']})+field('Fuso horário','timezone','America/Sao_Paulo')+field('E-mail de contato','email','treinamento@local')+'</div><button class="btn primary" id="saveSettings">Salvar preferências locais</button></div>'}
if(page==='assets'){title('Assets');html=intro('Assets','Arquivos usados pela interface dos sites, como logotipos, banners e imagens de tema.')+'<div class="empty"><b>Nenhum asset adicionado</b>O cadastro de assets será ampliado em uma próxima etapa.</div>'}
if(page==='exercises'){title('Exercícios LABOGAD');html=intro('Exercícios de treinamento','Pratique o fluxo de descrição usando a Sinopse do enredo do Carnaval 2027.')+'<div class="notice"><strong>Caso de treinamento</strong>Os dados da Sinopse incluem pontos que a cartilha marca como “a confirmar” ou “a validar”. Não trate hipóteses como fatos comprovados.</div>'+[['01 · Escolha do recurso','Identifique por que a Sinopse é um Documento (rico:Record), e não um conjunto documental.'],['02 · Preenchimento do Documento','Preencha título, código MS-E100-0001, espécie, âmbito e conteúdo, produção, extensão e conjunto.'],['03 · Representação digital','Diferencie os metadados do conteúdo daqueles referentes ao arquivo PDF.'],['04 · Entidades relacionadas','Pesquise antes de criar Pessoas, Organizações, Eventos, Atividades, Locais e Conjuntos.'],['05 · Controle de qualidade','Revise fontes, incertezas, proveniência, direitos e condições de acesso antes de publicar.']].map((x,i)=>'<div class="exercise"><h3>'+x[0]+'</h3><p>'+x[1]+'</p><label class="check-row"><input type="checkbox" data-exercise="'+i+'" '+(db.exerciseDone.includes(i)?'checked':'')+'> Marcar etapa como concluída</label></div>').join('')}
v.innerHTML=html;
if(page==='analysis')bindDocumentAnalysis();
const act=$('#primaryAction');if(act)act.onclick=()=>{if(page==='items')showForm('item');if(page==='templates')showForm('template');if(page==='sets')showForm('set');if(page==='sites')showForm('site');if(page==='users')showForm('user');if(page==='vocabularies')showForm('vocab')};
bindRows();
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
const filter=$('#filter');if(filter)filter.oninput=()=>{const q=filter.value.toLowerCase();$('#view tbody').innerHTML=listRows('items',x=>[esc(x.title),esc(x.template),esc(x.cls),esc(x.identifier),esc(x.visibility)]).replace(/<td><button[\s\S]*$/,'')};
const mf=$('#mediaForm');if(mf)mf.onsubmit=e=>{e.preventDefault();const f=new FormData(mf),item=db.items.find(x=>String(x.id)===String(f.get('itemId').split(' · ')[0]));db.media.push({id:uid(),itemId:item?.id,itemTitle:item?.title||'Sem item relacionado',identifier:f.get('identifier'),title:f.get('title'),technique:f.get('technique'),extent:f.get('extent'),date:f.get('date'),history:f.get('history')});save();render()};
document.querySelectorAll('[data-module]').forEach(b=>b.onclick=()=>{const m=db.modules.find(x=>x.name===b.dataset.module);m.installed=!m.installed;save();render()});
document.querySelectorAll('[data-exercise]').forEach(b=>b.onchange=()=>{const i=+b.dataset.exercise;db.exerciseDone=b.checked?[...new Set([...db.exerciseDone,i])]:db.exerciseDone.filter(x=>x!==i);save()});
const ss=$('#saveSettings');if(ss)ss.onclick=()=>alert('Preferências demonstrativas salvas nesta sessão de treinamento.');
}
document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
$('#globalSearch').addEventListener('keydown',e=>{if(e.key==='Enter'){searchTerm=e.target.value;go('items');const f=$('#filter');if(f){f.value=searchTerm;f.dispatchEvent(new Event('input'))}}});
$('#helpBtn').onclick=()=>modal('<div class="modal-head"><h2>Sobre este ambiente</h2><button id="closeModal">×</button></div><p>Simulador didático independente. As operações são locais e não alteram qualquer repositório Omeka S real.</p><p>Manual do Omeka S: estrutura e comportamento das funções. Cartilha LABOGAD: modelos, campos, vocabulários e regras metodológicas do Acervo Estácio 100 Anos.</p><div class="modal-foot"><button class="btn primary" id="closeModal2">Fechar</button></div>'),$('#modalRoot').addEventListener('click',e=>{if(e.target.id==='closeModal'||e.target.id==='closeModal2')closeModal()});
$('#accountMenu').onclick=()=>modal('<div class="modal-head"><h2>Usuário de treinamento</h2><button id="closeModal">×</button></div><p>Perfil simulado: Global Admin.</p><div class="notice">Esta conta não autentica em nenhum serviço e não corresponde a um usuário real do Omeka S.</div><div class="modal-foot"><button class="btn" id="closeModal2">Fechar</button></div>');
render();
})();