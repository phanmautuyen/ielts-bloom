// Nhật ký dùng ngày địa phương để không đổi ngày theo múi giờ UTC.
const localDay=(offset=0)=>{
 const d=new Date()
 d.setDate(d.getDate()+offset)
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
function readStudy(raw){
 const state={days:{},drafts:{},done:{},checks:{}}
 for(const [day,row] of Object.entries(raw?.days||{})){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||!Array.isArray(row?.newWords))continue
 state.days[day]={newWords:[...new Set(row.newWords.filter(w=>typeof w==='string'))],input:!!row.input,output:!!row.output,active:!!row.active}
 }
 for(const unit of units)for(const [id] of unit.sets){
 if(typeof raw?.drafts?.[id]==='string')state.drafts[id]=raw.drafts[id]
 if(raw?.done?.[id])state.done[id]=true
 state.checks[id]=unit.checks.map((_,i)=>!!raw?.checks?.[id]?.[i])
 }
 readDecks(state,raw)
 return state
}
let study=readStudy(),dailyRun=false
const dayLog=()=>study.days[localDay()]||{newWords:[],input:false,output:false}
function logStudy(type,w){
 const row=dayLog()
 row.active=true
 if(type==='word'){
 if(!w.level&&!row.newWords.includes(w.word))row.newWords.push(w.word)
 }else row[type]=true
 study.days[localDay()]=row
}
function streak(){
 const first=dayLog().active?0:1
 let n=0
 while(study.days[localDay(-first-n)]?.active)n++
 return n
}
const destinations=[
 ['Hôm nay','today()','house'],['Sổ từ vựng','home()','book-open'],['Listening','openSkill(0)','headphones'],['Reading','openSkill(2)','book-text'],['Writing','openUnit(0)','notebook-pen'],['Speaking','openUnit(3)','mic']
]
function navigation(n){
 const active=n===7?0:n<3?1:n-1
 return destinations.map(([label,action,icon],i)=>btn(i===1?'<span class="fullLabel">Sổ từ vựng</span><span class="shortLabel">Từ vựng</span>':label,action,i===active?'active':'',icon).replace('<button ','<button aria-label="'+label+'" ')).join('')
}
const vocabLinks=()=>`<div class="switch vocabLinks">${['Sổ từ','Ôn tập','Kiểm tra'].map((s,i)=>btn(s,['home()','intro(0)','tests()'][i],viewId===i||i===2&&viewId===3?'active':'',['book-open','layers','clipboard-check'][i])).join('')}</div>`
function remaining(){
 const used=dayLog().newWords
 return [...new Map(words.filter(w=>!w.known&&!w.level&&!used.includes(w.word)).reverse().map(w=>[w.word,w])).values()].reverse()
}
function today(){
 nav(7)
 document.title='Hôm nay · IELTS Bloom'
 const row=dayLog(),count=Math.min(5,row.newWords.length)
 const done=Number(count===5)+Number(row.input)+Number(row.output)
 const now=new Date().toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'long'})
 const skill=(i)=>btn(destinations[i][0],destinations[i][1],'',destinations[i][2])
 const tasks=[
 ['Từ vựng','Học 5 từ mới',count+'/5',count===5?'Đã học đủ 5 từ mới hôm nay.':remaining().length?'Lật thẻ rồi tự đánh giá để ghi nhận từng từ.':'Hết từ mới. Hãy thêm từ vào sổ để tiếp tục.',count===5?btn('Ôn tập','intro(0)','','layers'):remaining().length?btn('Học ngay','dailyWords()','primary','arrow-right'):btn('Thêm từ','add()','primary','plus'),'book-open',count===5],
 ['Nghe hoặc đọc','Làm 1 bài',row.input?'1/1':'0/1','Chọn một bài nghe hoặc đọc và nộp đáp án.',skill(2)+skill(3),'headphones',row.input],
 ['Viết hoặc nói','Luyện 1 bài',row.output?'1/1':'0/1','Xếp câu, viết một đoạn ngắn hoặc tập nói.',skill(4)+skill(5),'mic',row.output]
 ]
 main.innerHTML=`<div class="flex title"><h1>Hôm nay</h1><span class="streak">${icons.flame} ${streak()} ngày liên tiếp</span></div>
 <section class="hero dailyHero" data-date="${localDay()}"><svg viewBox="0 0 550 190" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="sky"><stop stop-color="#c1f3e4" stop-opacity="0"/><stop offset="1" stop-color="#b0ebdd"/></linearGradient>
<linearGradient id="paper"><stop stop-color="#ffe4b7"/><stop offset=".2" stop-color="#fff6df"/><stop offset="1" stop-color="#fffdf2"/></linearGradient>
<linearGradient id="cup"><stop stop-color="#ffbd42"/><stop offset="1" stop-color="#ff8b38"/></linearGradient>
</defs>
<path fill="url(#sky)" d="M0 188Q66 71 173 97T385 68T550 24V190H0"/>
<circle cx="418" cy="89" r="68" fill="#fff3bf"/>
<path fill="white" opacity=".8" d="M440 60q3-10 15-10a19 19 0 0 1 36 2q17-3 20 8M192 74q2-10 15-9a15 15 0 0 1 28 2q12-3 17 7"/>
<path fill="#8ddfca" d="M250 190Q330 87 388 110T550 81V190"/>
<path fill="#63ceb9" d="M385 190Q520 99 550 115V190"/>
<ellipse cx="324" cy="165" rx="193" ry="11" fill="#339e8c" opacity=".23"/>
<g fill="#239987"><path d="M386 155Q388 49 427 48Q456 49 386 155M402 149Q444 84 481 98Q502 119 402 149"/><path fill="#55bd86" d="M399 145Q446 47 465 66T399 145M430 154Q476 114 501 137T430 154"/></g>
<path stroke="#137565" fill="none" stroke-width="2" d="M401 145L454 78M402 149L472 106M436 149L484 140"/>
<g transform="rotate(3 315 141)">
<path d="M401 132H237Q221 132 221 148T237 164H401" stroke="#075964" stroke-width="6" fill="url(#paper)"/>
<path fill="#087c7d" d="M289 129H206Q184 129 184 148T204 167H289Q267 153 289 129"/>
<path stroke="#39b6a7" stroke-width="6" d="M214 133Q202 145 211 163M225 133Q213 145 222 163"/>
<path stroke="#ecd5ae" d="M290 144H397M318 155H399"/>
</g>
<g transform="rotate(-5 300 115)">
<path d="M207 100H373Q391 100 391 115T373 130H207" stroke="#ec7841" stroke-width="5" fill="url(#paper)"/>
<path fill="#ff9750" d="M326 98H404Q422 98 422 115T404 132H326Q342 116 326 98"/>
<path stroke="#eddbb6" d="M208 109H322M208 121H311"/>
<path fill="#ed6249" d="M252 114H271V151L261 143L252 151"/>
</g>
<path d="M388 70H244Q227 70 227 84T244 98H388" stroke="#0c8778" stroke-width="5" fill="url(#paper)"/>
<path fill="#12aa94" d="M308 68H229Q210 68 210 84T229 100H308Q293 83 308 68"/>
<path stroke="#75debe" stroke-width="4" d="M235 71Q224 84 235 97M245 71Q234 84 245 97"/>
<path stroke="#eddbb6" d="M310 80H386M320 90H384"/>
<path d="M420 118Q460 100 452 131Q447 147 424 143" fill="none" stroke="#ed822e" stroke-width="10"/>
<path fill="url(#cup)" d="M356 107H432Q432 165 409 165H380Q356 165 356 107"/>
<ellipse cx="394" cy="107" rx="38" ry="7" fill="#ffe39e"/>
<ellipse cx="394" cy="108" rx="33" ry="4" fill="#95512a"/>
<path d="M392 133c-9-13-22 1 0 14 23-14 8-26 0-14" fill="#fff8d5"/>
<path d="M65 139C119 130 177 64 126 76S158 157 258 40" fill="none" stroke="#31a994" stroke-width="2" stroke-dasharray="5 6"/>
<path fill="#078576" d="M210 28L295 12L266 61L246 42L234 53L233 38Z"/><path fill="#50d4b8" d="M210 28L295 12L233 38M246 42L295 12L266 61"/><path fill="#0eaf97" d="M234 53L241 39L295 12L233 38"/>
<path fill="#ffaf29" d="M168 27l3 9 9 3-9 3-3 9-3-9-9-3 9-3M337 31l3 8 8 3-8 3-3 8-3-8-8-3 8-3M506 77l2 6 6 2-6 2-2 6-2-6-6-2 6-2"/>
</svg>
<div class="kicker">${icons.sun} ${now.toUpperCase()}</div>
 <h2>${done===3?'Đã hoàn thành hôm nay!':'Kế hoạch học tập'}</h2>
 <div class="progress"><span style="width:${done/3*100}%"></span></div>
 <b>${done}/3 nhiệm vụ hoàn tất</b></section>
 <div class="dayGrid">${tasks.map(([label,headline,total,desc,buttons,icon,finished],i)=>`<section class="panel task tsk${i}"><div class="flex"><span class="taskIcon">${icons[icon]}</span><span class="state ${finished?'':'pending'}">${finished?'✓ ':''}${total}</span></div><small>${label}</small><h2>${headline}</h2><p>${desc}</p><div class="taskButtons">${buttons}</div></section>`).join('')}</div>
 <div class="panel aiStrip"><div><h3>Gia sư AI</h3><small>Hỏi về tiếng Anh hoặc lên kế hoạch theo tiến độ của bạn.</small></div><div class="taskButtons">${aiBtn('Hỏi gia sư','openAI()')}${btn('Lộ trình của tôi',"openAI('plan')")}</div></div><div class="panel week"><div><h3>7 ngày gần đây</h3><small>Mỗi ngày ôn ít nhất một từ hoặc hoàn thành một bài để giữ chuỗi.</small></div><div class="weekDays">${Array.from({length:7},(_,i)=>{
 const d=localDay(i-6),active=study.days[d]?.active
 return `<span class="${active?'studied':''} ${i===6?'currentDay':''}" title="${d}" aria-label="${d} ${active?'đã học':'chưa học'}">${d.slice(-2)}</span>`
 }).join('')}</div></div>`
 scrollTo(0,0)
}
function dailyWords(){
 nav(1)
 queue=remaining().slice(0,5-dayLog().newWords.length)
 if(!queue.length)return today()
 dailyRun=true;mode=0;index=0;answers=[];question();scrollTo(0,0)
}
setInterval(()=>{if($('.dailyHero')&&!dlg.open&&$('.dailyHero').dataset.date!==localDay())today()},30000)
let unitIndex=0,exerciseIndex=0,parts=[],picked=[]
const speaking=()=>unitIndex>=3
const unit=()=>units[unitIndex]
const exercise=()=>unit().sets[exerciseIndex]
const section=()=>speaking()?'Speaking':'Writing'
function openUnit(n){
 unitIndex=n
 nav(speaking()?6:5)
 const u=unit(),base=speaking()?3:0,group=units.slice(base,base+3)
 const all=group.flatMap(g=>g.sets)
 document.title=section()+' · IELTS Bloom'
 main.innerHTML=`<div class="flex title"><h1>${section()}</h1><span class="state">${all.filter(([id])=>study.done[id]).length}/${all.length} bài đã làm</span></div>
 <div class="switch formats skillSwitch">${group.map((g,i)=>btn(g.title,'openUnit('+(base+i)+')',g===u?'active':'')).join('')}</div>
 <div class="layout"><section class="panel sheet"><div class="kicker">${icons.lightbulb} HƯỚNG DẪN A2</div><h2>Cách làm</h2><p>${u.guide}</p><div class="example"><h3>Ví dụ giải mẫu</h3><p lang="en">${u.example}</p>${speaking()?btn('Nghe ví dụ','playClip(0)','plain','volume-2'):''}<p>${u.why}</p></div></section>
 <section class="panel sheet"><div class="kicker">${icons.pencil} IELTS ACADEMIC</div><h2>Bài tự luyện</h2>
 <div class="stack">${u.sets.map(([id,name],i)=>btn(`<span class="num">0${i+1}</span><span>${esc(name)}<small>${study.done[id]?'✓ Đã hoàn thành':study.drafts[id]?'Có bản nháp':u.title}</small></span>${icons['chevron-right']}`,'beginUnit('+i+')','lessonLink')).join('')}</div></section></div>`
 scrollTo(0,0)
}
function beginUnit(i){
 cleanMedia();stopLesson();hidePop()
 exerciseIndex=i
 const [id,name,prompt,sample,why,table]=exercise(),u=unit()
 locked=unitIndex===0
 const speakingMode=speaking()
 const format=unitIndex===1||unitIndex===2
 const tableHtml=table?`<table lang="en">${table.map((line,r)=>'<tr>'+line.map(t=>r?'<td>'+t+'</td>':'<th>'+t+'</th>').join('')+'</tr>').join('')}</table>`:''
 const taskText=format?`<p class="muted">Mẫu A2 rút gọn. Khi thi thật, Task ${unitIndex} yêu cầu tối thiểu ${unitIndex===1?150:250} từ.</p>`:''
 const checklist=u.checks.map((s,j)=>`<label><input type="checkbox" ${study.checks[id][j]?'checked':''} onchange="study.checks[exercise()[0]][${j}]=this.checked;save(words)">${s}</label>`).join('')
 const work=unitIndex===0?'<div id="sort"></div>':speakingMode?recordPanel():`<label for="writing">Bài viết của bạn</label><textarea id="writing" rows="9" placeholder="Viết bằng tiếng Anh…" lang="en" oninput="draft()">${esc(study.drafts[id])}</textarea><small id="wordCount"></small>${aiBtn('Nhờ AI sửa bài',"openAI('writing')")}`
 main.innerHTML=`<div class="flex trail">${btn(section(),'openUnit(unitIndex)','plain','arrow-left')}<b>${u.title} · Bài ${i+1}</b></div>
 <div class="layout"><section class="panel sheet source"><div class="kicker">${icons[speakingMode?'mic':'pencil']} ĐỀ BÀI</div><h2>${name}</h2><p class="prompt">${esc(prompt)}</p>${tableHtml}
 ${speakingMode?btn('Nghe câu hỏi','playClip(1)','plain','volume-2'):''}
 <div class="example"><h3>${speakingMode?'Gợi ý trả lời':'Khung bài'}</h3><p class="lines">${u.frame}</p></div>${taskText}</section>
 <section class="panel sheet"><h2>${speakingMode?'Luyện nói':u.title}</h2>${work}
 <div id="model" ${unitIndex===0?'hidden':''}><details><summary>${speakingMode?'Câu trả lời mẫu':'Bài mẫu'} và giải thích</summary><p lang="en">${esc(sample.split('|').join(' '))}</p>
 ${speakingMode?btn('Nghe mẫu','playClip(2)','plain','volume-2'):''}<p>${esc(why)}</p></details>
 <h3>Tự kiểm tra</h3><div class="checklist">${checklist}</div>
 <div id="finish">${btn('Hoàn thành bài','finishUnit()','primary submit','check')}</div></div>
 </section></div>`
 if(unitIndex===0){
 parts=sample.split('|');picked=[]
 do{mix(parts)}while(parts.join('|')===sample)
 drawSort()
 }else if(format)countText()
 scrollTo(0,0)
}
function drawSort(){
 const token=(s,i,remove)=>btn(esc(s),remove?'picked.splice('+i+',1);drawSort()':'picked.push('+i+');drawSort()')
 $('#sort').innerHTML=`<p class="muted">Chọn lần lượt các cụm từ. Chạm lại để bỏ chọn.</p>
 <div class="tokens answerBox">${picked.map((j,i)=>token(parts[j],i,true)).join('')||'Câu của bạn…'}</div>
 <div class="tokens">${parts.map((s,j)=>picked.includes(j)?'':token(s,j,false)).join('')}</div>
 ${picked.length===parts.length?btn('Nộp bài','checkSort()','primary submit'):''}`
}
function checkSort(){
 locked=false
 const line=picked.map(j=>parts[j]).join('|'),ok=line===exercise()[3]
 $('#sort').innerHTML=`<p>${esc(line.split('|').join(' '))}</p><b class="${ok?'active':'danger'}">${ok?'Đúng thứ tự!':'Chưa đúng thứ tự. Hãy xem câu mẫu bên dưới.'}</b>${btn('Xếp lại','beginUnit(exerciseIndex)','plain','rotate-ccw')}`
 $('#model').hidden=false
 $('#model details').open=true
 if(ok)finishUnit()
}
function countText(saved=true){
 const n=($('#writing').value.match(/[a-z]+(?:['’-][a-z]+)*/ig)||[]).length
 $('#wordCount').textContent=n+' từ · '+(saved?'Tự lưu trên thiết bị':'Chưa lưu được')
 return n
}
function draft(){
 study.drafts[exercise()[0]]=$('#writing').value
 countText(save(words))
}
function finishUnit(){
 if($('#writing')&&!countText())return note('Hãy viết câu trả lời bằng tiếng Anh trước.')
 if(recorder?.state==='recording')return note('Hãy dừng ghi âm trước khi hoàn thành.')
 if(speaking()&&!clipURL&&!confirm('Bạn đã luyện nói thành tiếng mà không ghi âm và muốn hoàn thành bài?'))return
 study.done[exercise()[0]]=true
 logStudy('output')
 if(!save(words))return
 $('#finish').innerHTML=`<p class="active">✓ Đã hoàn thành bài hôm nay</p><div class="flex">${btn('Hôm nay','today()')}${exerciseIndex+1<unit().sets.length?btn('Bài tiếp theo','beginUnit(exerciseIndex+1)','primary'):btn('Chọn bài','openUnit(unitIndex)','primary')}</div>`
}
let recorder=null,micStream=null,clipURL='',elapsedTimer,mediaId=0,modelAudio=null,prepTimer
function recordPanel(){
 return `${unitIndex===4?btn('Chuẩn bị 1 phút','prepareTalk()','plain prep','clock'):''}
 <p>Trả lời bằng lời của bạn rồi nghe lại để tự kiểm tra.</p>
 <div class="flex">${btn('Ghi âm','recordTalk()','primary record','mic')}<b id="elapsed">00:00</b></div>
 <p id="recStatus" class="muted" role="status">Chỉ bật mic khi bạn bấm ghi âm. Bản ghi tạm sẽ mất khi rời bài. Bạn có thể tải về trước khi rời.</p>
 <div id="playback"></div>`
}
const mmss=n=>[Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join(':')
function prepareTalk(){
 clearInterval(prepTimer)
 const end=Date.now()+60000
 $('.prep').textContent='01:00'
 prepTimer=setInterval(()=>{
 const left=Math.ceil((end-Date.now())/1000)
 if(left<=0)clearInterval(prepTimer)
 $('.prep').textContent=left>0?mmss(left):'Hết giờ chuẩn bị'
 },250)
}
function stopModel(){
 if(modelAudio){modelAudio.pause();modelAudio=null}
 $('#playback audio')?.pause()
}
function playClip(n){
 if(recorder?.state==='recording')return note('Hãy dừng ghi âm trước khi nghe mẫu.')
 stopModel();stopLesson()
 const id=n===0?'eg'+(unitIndex-3):exercise()[0]+(n===1?'q':'')
 const audio=modelAudio=new Audio(recordings[id]||'audio/'+id+'.mp3')
 audio.playbackRate=.85
 audio.play().catch(()=>{if(modelAudio===audio)speak(n?exercise()[n+1]:unit().example)})
}
function releaseMic(){
 clearInterval(elapsedTimer)
 micStream?.getTracks().forEach(t=>t.stop())
 micStream=null
}
function cleanMedia(){
 mediaId++;clearInterval(prepTimer)
 if(recorder?.state==='recording')recorder.stop()
 recorder=null;releaseMic();stopModel()
 if(clipURL)URL.revokeObjectURL(clipURL)
 clipURL=''
}
window.addEventListener('pagehide',cleanMedia)
async function recordTalk(){
 const button=$('.record'),status=$('#recStatus')
 if(recorder?.state==='recording'){button.disabled=true;recorder.stop();return}
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){
 status.textContent='Trình duyệt chưa hỗ trợ ghi âm ở đây. Hãy mở bằng Chrome hoặc Safari qua HTTPS. Bạn vẫn có thể luyện nói trực tiếp.'
 return
 }
 const token=++mediaId
 button.disabled=true
 status.textContent='Đang chờ quyền sử dụng mic…'
 function fail(){
 releaseMic();button.disabled=false;button.innerHTML=icons.mic+' Ghi âm'
 status.textContent='Không ghi được. Hãy kiểm tra quyền mic của trang và thiết bị, rồi thử lại. Bạn vẫn có thể luyện nói trực tiếp.'
 }
 try{
 const stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(token!==mediaId){stream.getTracks().forEach(t=>t.stop());return}
 micStream=stream;stopModel();stopLesson();clearInterval(prepTimer)
 if($('.prep'))$('.prep').textContent='Chuẩn bị 1 phút'
 const r=recorder=new MediaRecorder(stream),chunks=[]
 r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 r.onerror=()=>{if(token===mediaId)fail()}
 r.onstop=()=>{
 if(token!==mediaId)return
 releaseMic()
 if(!chunks.length)return fail()
 button.disabled=false;button.innerHTML=icons.mic+' Ghi lại'
 const blob=new Blob(chunks,{type:r.mimeType||chunks[0].type})
 if(clipURL)URL.revokeObjectURL(clipURL)
 clipURL=URL.createObjectURL(blob)
 const ext=blob.type.includes('mp4')?'m4a':blob.type.includes('ogg')?'ogg':'webm'
 $('#playback').innerHTML=`<audio controls playsinline src="${clipURL}" onplay="modelAudio?.pause()"></audio><a href="${clipURL}" download="Bloom-${exercise()[0]}-${localDay()}.${ext}">Tải bản ghi</a>${aiBtn('Nhờ AI nhận xét bài nói',"openAI('speaking')")}`
 status.textContent='Hãy nghe lại. Tải bản ghi nếu muốn giữ trước khi ghi lại hoặc rời bài.'
 }
 r.start()
 button.disabled=false;button.innerHTML=icons.square+' Dừng ghi'
 status.textContent='Đang ghi âm…'
 const started=Date.now()
 $('#elapsed').textContent='00:00'
 elapsedTimer=setInterval(()=>{$('#elapsed').textContent=mmss(Math.floor((Date.now()-started)/1000))},250)
 }catch{if(token===mediaId)fail()}
}
