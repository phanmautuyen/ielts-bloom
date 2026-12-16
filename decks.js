// Deck state travels with the study journal in local storage and JSON backups.
function readDecks(state,raw){
 const decks=[{id:'base',name:'Danh sách chung'}]
 const ids=new Set(['base'])
 for(const d of Array.isArray(raw?.decks)?raw.decks:[]){
  if(typeof d?.name!=='string'||!d.name.trim()||typeof d.id!=='string'||!/^\w+$/.test(d.id))continue
  if(!ids.has(d.id)){
   ids.add(d.id)
   decks.push({id:d.id,name:d.name})
  }
  const deck=decks.find(x=>x.id===d.id)
  deck.name=d.name
  if(Array.isArray(d.order)){
   deck.order=[...new Set(d.order.filter(x=>typeof x==='string'))]
   deck.index=Number.isSafeInteger(d.index)&&d.index>=0?Math.min(d.index,deck.order.length):0
   deck.round=Number.isSafeInteger(d.round)&&d.round>0?d.round:1
   deck.step=[1,2,3].includes(d.step)?d.step:1
   deck.answer=typeof d.answer==='string'?d.answer:''
   deck.wrong=!!d.wrong
   if(deck.step===2&&deck.wrong)deck.answer=""
  }
 }
 state.decks=decks
 state.activeDeck=ids.has(raw?.activeDeck)?raw.activeDeck:'base'
}
const activeDeck=()=>study.decks.find(d=>d.id===study.activeDeck)
const deckOf=w=>study.decks.find(d=>d.id===w.deck)||study.decks[0]
const deckOptions=selected=>study.decks.map(d=>`<option value="${d.id}" ${selected===d?'selected':''}>${esc(d.name)}</option>`).join('')
function deckPicker(){
 return `<select aria-label="Danh sách từ" onchange="study.activeDeck=this.value;save(words);choose(true)">${deckOptions(activeDeck())}</select>`
}
function deckFields(w){
 return `<label>Danh sách<select name="deck">${deckOptions(w.deck?deckOf(w):activeDeck())}</select></label>
 ${w.known?'<label>Trạng thái<select name="known"><option>Đã biết</option><option>Học lại</option></select></label>':''}`
}
function readDeckFields(w,box){
 w.deck=box.querySelector('[name=deck]').value
 if(box.querySelector('[name=known]')?.selectedIndex===1)w.known=false
}
function nameDeck(rename){
 const d=activeDeck()
 const name=prompt('Tên danh sách',rename?d.name:'')?.trim()
 if(!name)return
 if(study.decks.some(x=>x.name.toLowerCase()===name.toLowerCase()))return note('Tên danh sách đã tồn tại.')
 if(rename)d.name=name
 else{
  study.activeDeck='d'+Date.now()
  study.decks.push({id:study.activeDeck,name})
 }
 if(save(words))resetHome()
}
function removeDeck(){
 const d=activeDeck()
 if(d.id==='base'||!confirm('Xóa danh sách này và chuyển các từ về '+study.decks[0].name+'?'))return
 const next=words.map(w=>!w.topic&&deckOf(w)===d?{...w,deck:'base'}:w)
 study.decks=study.decks.filter(x=>x!==d)
 study.activeDeck='base'
 if(save(next))resetHome()
}
function deckPanel(){
 const d=activeDeck(),group=pool(),known=group.filter(w=>w.known).length
 return `<section class="deckPanel">
 <div class="deckActions">${btn('Tạo danh sách','nameDeck(false)','','plus')}${iconBtn('Đổi tên danh sách','nameDeck(true)','pencil')}${d.id==='base'?'':iconBtn('Xóa danh sách','removeDeck()','trash-2')}</div>
 <h2>${esc(d.name)}</h2><p>${group.length} từ · ${known} đã biết${d.order?' · Vòng '+d.round+' · '+d.index+'/'+d.order.length+' đã học':''}</p>
 ${group.length>known?btn(d.order?'Tiếp tục học':'Bắt đầu học','learnDeck()','primary','layers'):group.length?'Bạn đã biết hết các từ. Chọn chỉnh sửa từ để học lại.':btn('Thêm từ mới','add()','primary','plus')}</section>`
}
function resetCard(d){
 Object.assign(d,{step:1,answer:'',wrong:false})
}
// Clicking the word or the card background moves keyboard focus to the page.
document.addEventListener('keydown',e=>{
 if(e.key!=='Enter'||e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return
 const next=document.querySelector('.deckCard #deckNext')
 if(!next||document.querySelector('#deckAnswer')||document.querySelector('dialog[open]'))return
 if(e.target!==document.body&&e.target!==next)return
 e.preventDefault()
 if(!e.repeat)next.click()
})

function learnDeck(){
 const d=activeDeck(),group=learnable()
 if(!group.length)return home()
 const lookup=new Map(group.map(w=>[w.word,w]))
 const previous=d.order?.[d.index]
 const done=(d.order||[]).slice(0,d.index).filter(x=>lookup.has(x))
 const remaining=(d.order||[]).slice(d.index).filter(x=>lookup.has(x))
 const seen=new Set([...done,...remaining])
 if(d.order)remaining.push(...group.map(w=>w.word).filter(x=>!seen.has(x)))
 if(!remaining.length){
  d.round=(d.round||0)+1
  d.order=group.sort((a,b)=>(b.errors||0)-(a.errors||0)).map(w=>w.word)
  d.index=0
  resetCard(d)
 }else{
  d.order=done.concat(remaining)
  d.index=done.length
  if(previous!==remaining[0])resetCard(d)
 }
 const w=lookup.get(d.order[d.index])
 if(!save(words))return
 nav(0)
 const feedback=`<p class="danger" role="alert">Chưa đúng. Đáp án đúng là <b>${esc(w.word)}</b></p>`
 const speaker=hear("speak(activeDeck().order[activeDeck().index],'en-US');(document.querySelector('#deckAnswer')||document.querySelector('#deckNext')).focus()")
 const letters=mix([...w.word])
 if(letters.join('')===w.word)letters.push(letters.shift())
 main.innerHTML=`<section class="deckLesson">
 <div class="deckLine">${iconBtn('Về danh sách','home()','arrow-left')}<b>${esc(d.name)}</b><small>Vòng ${d.round} · ${d.index+1}/${d.order.length} từ</small></div>
 <progress aria-label="Tiến độ" max="${d.order.length}" value="${d.index+1}"></progress>
 <div class="panel deckCard">
 <div class="kicker">BƯỚC ${d.step}/3 · ${['THẺ GHI NHỚ','NGHE VÀ VIẾT','GHÉP CHỮ'][d.step-1]}</div>
 ${d.step===1?`<h1>${esc(w.word)}</h1>
 <p>${esc(w.ipa)} ${esc(w.type)}</p>
 <h2>${esc(w.vi)}</h2>
 <div class="deckActions">${speaker} US</div>
 ${w.example?`<p lang="en">${esc(w.example)}</p>`:''}`:
 `<h2>${esc(w.vi)}</h2>
 ${d.step===2?`<div class="deckActions">${speaker} US</div>
 <p>Nghe và viết lại từ bạn nghe được</p>`:
 `Gõ từ tiếng Anh theo nghĩa trên
 <div class="deckLetters">${letters.map(l=>'<b>'+esc(l.toUpperCase())+'</b>').join('')}</div>`}
 <input id="deckAnswer" aria-label="Nhập từ" placeholder="Nhập từ" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(d.answer)}" aria-invalid="${d.wrong}">
 ${d.wrong?feedback:''}`}
 <div class="deckLine">${d.step===1?btn('Tôi đã biết từ này','skipKnown()'):'<small>Nhấn Enter để kiểm tra</small>'}
 <button class="primary" id="deckNext">${d.step===1?'Tiếp tục':'Kiểm tra'} ${icons['arrow-right']}</button></div>
 </div></section>`
 const input=$('#deckAnswer'),next=$('#deckNext')
 if(input){
  input.oninput=()=>{
   if(d.wrong){
    d.wrong=false
    input.setAttribute("aria-invalid","false")
    $('.deckCard [role=alert]')?.remove()
   }
   d.answer=input.value
   save(words)
  }
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();if(!e.repeat)next.click()}}
 }
 next.onclick=()=>{
  if(d.step===1)d.step=2
  else{
   const answer=input.value.trim().toLowerCase().replaceAll('’',"'")
   if(!answer)return input.focus()
   if(answer!==w.word.replaceAll('’',"'")){
    d.wrong=true
    w.errors=(Number(w.errors)||0)+1
    if(d.step===2)d.answer=input.value=''
    save(words)
    input.setAttribute("aria-invalid","true")
    if(!$('.deckCard [role=alert]'))input.insertAdjacentHTML('afterend',feedback)
    input.focus()
    return
   }else{
    note('Chính xác!')
    if(d.step===2){d.step=3;d.answer=''}
    else{
     d.index++
     resetCard(d)
     if(!schedule(true,w))return
    }
   }
  }
  learnDeck()
 }
 ;(input||next).focus()
}
function skipKnown(){
 const d=activeDeck()
 const w=pool().find(x=>x.word===d.order[d.index])
 w.known=true
 resetCard(d)
 if(save(words))learnDeck()
}
