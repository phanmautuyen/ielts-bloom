// Listening và Reading
let kind=0,lessonIndex=0,readingVoice=null,rate=.85
const isListening=()=>kind<2
const sectionName=()=>isListening()?'Listening':'Reading'
const lesson=()=>practice[kind].sets[lessonIndex]
function bestScores(data){
 const valid={}
 for(const group of practice)for(const [id,,,questions] of group.sets){
 const score=data?.[id]
 if(Number.isInteger(score)&&score>=0&&score<=questions.length)valid[id]=score
 }
 return valid
}
function openSkill(k){
 kind=k
 nav(isListening()?3:4)
 const group=practice[k],base=k-k%2,groups=practice.slice(base,base+2),all=groups.flatMap(g=>g.sets)
 const done=all.filter(([id])=>id in scores).length
 document.title=sectionName()+' · IELTS Bloom'
 main.innerHTML=`<div class="flex title"><h1>${sectionName()}</h1><span class="state">${done}/${all.length} bài đã làm</span></div>
 <div class="switch formats skillSwitch">${groups.map((g,i)=>btn(g.title,'openSkill('+(base+i)+')',base+i===kind?'active':'')).join('')}</div>
 <div class="layout">
 <section class="panel sheet"><div class="kicker">${icons['lightbulb']} HƯỚNG DẪN A2</div>
 <h2>Cách làm</h2><p>${group.guide}</p>
 <div class="example"><h3>Ví dụ giải mẫu</h3><p lang="en">${esc(group.example)}</p>
 ${isListening()?btn('Nghe ví dụ','toggleVoice(true)','plain','volume-2'):''}
 <p>${esc(group.solution)}</p></div>
 </section>
 <section class="panel sheet"><div class="kicker">${icons['pencil']} IELTS ACADEMIC</div><h2>Bài tự luyện</h2>
 <p class="muted">${isListening()?'Bạn có thể nghe lại và đổi tốc độ.':'Bạn có thể bấm vào từ lạ để tra sau khi nộp bài.'}</p>
 <div class="stack">${group.sets.map(([id,name,,qs],i)=>btn(`<span class="num">${String(i+1).padStart(2,'0')}</span><span>${esc(name)}<small>${id in scores?'Cao nhất · '+scores[id]+'/'+qs.length:qs.length+' câu hỏi'}</small></span>${icons['chevron-right']}`,'runLesson('+i+')','lessonLink')).join('')}</div></section></div>`
 scrollTo(0,0)
}
// Các bản MP3 dự phòng được tạo từ nội dung bài bằng Piper, giọng en_US-ljspeech-medium.
const recordings={}
function stopLesson(){
 if(readingVoice instanceof Audio)readingVoice.pause()
 readingVoice=null
 window.speechSynthesis?.cancel()
 if($('#listen'))$('#listen').innerHTML=icons.play+' Nghe bài'
}
function toggleVoice(demo=false){
 if(readingVoice)return stopLesson()
 stopLesson()
 const id=demo?'demo'+kind:lesson()[0], speed=demo ? .85 : rate
 const fallback=()=>{
 const a=readingVoice=new Audio(recordings[id]||'audio/'+id+'.mp3')
 a.playbackRate=speed
 a.onended=()=>{if(readingVoice===a)stopLesson()}
 a.play().catch(()=>{
 if(readingVoice!==a)return
 stopLesson()
 note('Không phát được âm thanh. Hãy kiểm tra giọng tiếng Anh hoặc bấm nghe lại.')
 })
 }
 if(!demo)$('#listen').innerHTML=icons.square+' Dừng nghe'
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return fallback()
 const u=readingVoice=new SpeechSynthesisUtterance(demo?practice[kind].example:lesson()[2])
 u.lang='en-GB';u.rate=speed
 const voices=speechSynthesis.getVoices()
 u.voice=voices.find(v=>v.lang==='en-GB')||voices.find(v=>v.lang.startsWith('en'))||null
 u.onend=()=>{if(readingVoice===u)stopLesson()}
 u.onerror=()=>{if(readingVoice===u)fallback()}
 try{speechSynthesis.speak(u)}catch{fallback()}
}
function passage(text){
 return text.split(/([a-zA-Z]+(?:['’-][a-zA-Z]+)*)/).map((part,i)=>i%2?`<span class="term">${esc(part)}</span>`:esc(part)).join('')
}
function clickTerm(e){
 if(locked||!e.target.matches('.term')||!getSelection().isCollapsed)return
 hidePop()
 anchor=e.target.getBoundingClientRect()
 showWord(e.target.textContent.toLowerCase(),serial)
}
function runLesson(i,answers=null){
 lessonIndex=i
 stopLesson();hidePop()
 window.getSelection().removeAllRanges()
 locked=!answers
 const group=practice[kind],[id,name,text,qs]=lesson()
 const mark=answers?.map((a,j)=>qs[j][1].toLowerCase().split('|').includes(a.trim().toLowerCase()))
 const total=mark?.filter(Boolean).length
 if(answers){
 const previous=scores
 scores={...scores,[id]:Math.max(total,scores[id]||0)}
 if(answers.some(Boolean))logStudy('input')
 if(!save(words))scores=previous
 }
 const controls=`<div class="sound flex"><button class="primary" type="button" id="listen" onclick="toggleVoice()">${icons.play} Nghe bài</button>
 <select aria-label="Tốc độ đọc" onchange="rate=Number(this.value);if(readingVoice){stopLesson();toggleVoice()}">${[.65,.85,1].map((v,j)=>`<option value="${v}" ${rate===v?'selected':''}>${['Chậm','Vừa','Bình thường'][j]} · ${v}×</option>`).join('')}</select></div>`
 const source=`<section class="panel sheet source" id="source"><div class="kicker">${icons[isListening()?'headphones':'book-open']} ${isListening()?'BÀI NGHE':'BÀI ĐỌC'} · ${i+1}</div><h2>${esc(name)}</h2>
 ${isListening()?controls:''}
 ${isListening()&&!answers?'<p class="muted">Đọc câu hỏi trước khi nghe. Lời bài nghe sẽ hiện sau khi nộp. Đổi tốc độ sẽ phát lại từ đầu.</p>':`${isListening()?'<h3>Lời bài nghe</h3>':''}<p class="passage" lang="en" onclick="clickTerm(event)">${answers?passage(text):esc(text)}</p><small>${answers?'Chạm vào từ tiếng Anh để tra và lưu.':'Bạn có thể tra từ sau khi nộp bài.'}</small>`}
 ${btn('Đến câu hỏi',"jumpTo('questions')",'plain onlyMobile','arrow-down')}</section>`
 const body=qs.map(([q,correct,why,opts],j)=>{
 const choices=kind===2?['True','False','Not Given']:opts
 return `<div class="exercise" role="group" aria-labelledby="q${j}">
 <div class="qline" id="q${j}"><span class="num">${j+1}</span><b lang="en">${esc(q)}</b></div>
 ${answers?`<div class="feedback ${mark[j]?'right':'wrong'}"><b>${mark[j]?'✓ Đúng':'Chưa đúng'} · ${esc(answers[j]||'Bỏ trống')}</b><p>Đáp án <strong>${esc(correct.split('|')[0])}</strong></p>${esc(why)}</div>`:
 choices?`<div class="choices ${kind===2?'tf':''}">${choices.map(opt=>`<label><input type="radio" name="a${j}" value="${esc(opt)}">${esc(opt)}</label>`).join('')}</div>`:
 `<input class="fill" name="a${j}" aria-labelledby="q${j}" lang="en" placeholder="Nhập đáp án" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="70">`}
 </div>`
 }).join('')
 const next=i+1<group.sets.length?btn('Bài tiếp theo','runLesson('+(i+1)+')','primary','arrow-right'):btn('Chọn bài','openSkill(kind)','primary')
 main.innerHTML=`<div class="flex trail">${btn(sectionName(),'openSkill(kind)','plain','arrow-left')}<b>${group.title}</b></div>
 ${answers?`<div class="result flex"><h2>Đúng ${total}/${qs.length} câu</h2>${btn('Làm lại','runLesson(lessonIndex)','','rotate-ccw')}</div>`:''}
 <div class="layout lessonGrid">${source}
 <section class="panel sheet" id="questions"><h2>${answers?'Giải thích đáp án':'Câu hỏi'}</h2>
 <p class="muted">${group.instruction}</p>
 ${answers?aiBtn('Nhờ AI giải thích',"openAI('review')")+body+`<div class="flex">${btn('Làm lại','runLesson(lessonIndex)')}${next}</div>`:`<form onsubmit="event.preventDefault();submitLesson(this)">${body}<button class="primary submit">${icons.check} Nộp bài</button></form>`}</section></div>
 <div class="onlyMobile shortcut">${btn(isListening()?'Bài nghe':'Bài đọc',"jumpTo('source')",'','arrow-up')}</div>`
 scrollTo(0,0)
}
function jumpTo(id){document.getElementById(id).scrollIntoView({block:'start'})}
function submitLesson(form){
 const data=new FormData(form)
 const answers=lesson()[3].map((_,i)=>(data.get('a'+i)||'').trim())
 const missing=answers.filter(a=>!a).length
 if(missing&&!confirm('Còn '+missing+' câu trống. Bạn vẫn muốn nộp bài?'))return
 runLesson(lessonIndex,answers)
}
