// Only import on the dedicated link, leaving other visitors' personal lists alone.
window.addEventListener('hashchange',()=>{if(location.hash==='#tu-vung-31')location.reload()})
if(location.hash==='#tu-vung-31')openVocabulary31()

function openVocabulary31(){
 const entries=`medical|y tế, y khoa, thuộc về y học|ˈmɛdɪkəl|Tính từ
degrees|độ, độ C, độ F|dɪˈɡriːz|Danh từ
arrived|đến, đã đến, đã tới|əˈraɪvd|Động từ
practice|thực hành, luyện tập, tập|ˈpræktɪs|Động từ
routine|thói quen, quy trình, thủ tục|ruːˈtiːn|Danh từ
audience|khán giả, người xem, công chúng|ˈɑːdiəns|Danh từ
for hours|hàng giờ, suốt nhiều giờ, trong nhiều giờ liền|fər ˈaʊɚz|Cụm từ
advice|lời khuyên, tư vấn|ədˈvaɪs|Danh từ
challenge|thách thức, thử thách, sự thử thách|ˈtʃælɪndʒ|Danh từ
situation|tình hình, hoàn cảnh, tình huống|ˌsɪtʃuˈeɪʃən|Danh từ
depends|phụ thuộc vào, dựa vào, phụ thuộc|dɪˈpɛndz|Động từ
factors|yếu tố, nhân tố, nguyên nhân|ˈfæktɚz|Danh từ
adults|người lớn, người trưởng thành|əˈdʌlts|Danh từ
appears|xuất hiện, hiện ra, dường như|əˈpɪrz|Động từ
cooperate|hợp tác, cộng tác, chung sức|koʊˈɑːpəˌreɪt|Động từ
policy|chính sách, quy chế|ˈpɑːləsi|Danh từ
concerns|mối quan tâm, lo ngại, quan tâm|kənˈsɝːnz|Danh từ, động từ
purpose|mục đích, ý định, ý nghĩa|ˈpɝːpəs|Danh từ
namely|cụ thể là, tức là, nói cách khác|ˈneɪmli|Trạng từ
conducted|tiến hành, thực hiện, dẫn dắt|kənˈdʌktɪd|Động từ
behaviour|hành vi, cách cư xử, thái độ|bɪˈheɪvjɚ|Danh từ
button|nút, nút bấm, nút nhấn|ˈbʌtən|Danh từ
similar|tương tự, giống, na ná|ˈsɪməlɚ|Tính từ
complex|phức tạp, rắc rối, khu phức hợp|ˈkɑːmplɛks|Tính từ, danh từ
structure|cấu trúc, kết cấu, cơ cấu|ˈstrʌktʃɚ|Danh từ
freshness|sự tươi mới, độ tươi|ˈfrɛʃnəs|Danh từ
guard|bảo vệ, canh gác, nhân viên bảo vệ|ɡɑːrd|Danh từ, động từ
elements|yếu tố, nguyên tố, thành phần|ˈɛləmənts|Danh từ
role|vai trò, nhiệm vụ, vai|roʊl|Danh từ
various|khác nhau, đa dạng, nhiều loại|ˈvɛriəs|Tính từ
experience|kinh nghiệm, trải nghiệm, sự từng trải|ɪkˈspɪriəns|Danh từ`
 const id='vocab31'
 try{
  const raw=localStorage.getItem(key)
  if(raw)parse(raw)
 }catch{return note('Không đọc được dữ liệu cũ. Chưa thêm từ.')}
 const existing=new Set(words.filter(w=>!w.topic).map(w=>w.word))
 const added=entries.split('\n').map(line=>{
  const [word,vi,ipa,type]=line.split('|')
  return {...fresh(word),vi,ipa:'/'+ipa+'/',type,deck:id}
 }).filter(w=>!existing.has(w.word))
 const previous=study
 study={...study,decks:[...study.decks]}
 if(added.length&&!study.decks.some(d=>d.id===id))study.decks.push({id,name:'IELTS · Bộ 31 từ'})
 if(study.decks.some(d=>d.id===id))study.activeDeck=id
 if(!save([...added,...words])){study=previous;return}
 history.replaceState(null,'',location.pathname+location.search)
 personal=true
 resetHome()
 note('Đã thêm '+added.length+' từ. Giữ nguyên '+(31-added.length)+' từ đã có.')
}
