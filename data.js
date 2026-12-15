// Từ, nghĩa, phiên âm, loại từ, ví dụ
const starter = [
["journey","chuyến đi","/ˈdʒɜː.ni/","Danh từ","The journey takes two hours."],
["improve","cải thiện","/ɪmˈpruːv/","Động từ","I want to improve my English."],
["healthy","khỏe mạnh","/ˈhel.θi/","Tính từ","Walking keeps me healthy."],
["environment","môi trường","/ɪnˈvaɪ.rən.mənt/","Danh từ","Trees help the environment."],
["usually","thường xuyên","/ˈjuː.ʒu.ə.li/","Trạng từ","I usually walk to school."],
["borrow","mượn","/ˈbɒr.əʊ/","Động từ","Can I borrow your pen?"],
["library","thư viện","/ˈlaɪ.brər.i/","Danh từ","Our library opens at nine."],
["quiet","yên tĩnh","/ˈkwaɪ.ət/","Tính từ","This street is quiet."],
["ticket","vé","/ˈtɪk.ɪt/","Danh từ","I need a bus ticket."],
["arrive","đến nơi","/əˈraɪv/","Động từ","We arrive at six."],
["village","ngôi làng","/ˈvɪl.ɪdʒ/","Danh từ","My village is small."],
["cheap","rẻ","/tʃiːp/","Tính từ","This bag is cheap."],
["breakfast","bữa sáng","/ˈbrek.fəst/","Danh từ","I eat eggs for breakfast."],
["weather","thời tiết","/ˈweð.ər/","Danh từ","The weather is nice today."],
["enjoy","thích","/ɪnˈdʒɔɪ/","Động từ","I enjoy reading books."]
];
const lessons=[
["Ôn tập","Đọc từ, thử nhớ nghĩa rồi lật thẻ. Chọn đúng mức bạn nhớ để hẹn lần ôn tiếp theo.","book nghĩa là sách. Nếu nhớ đúng, chọn Đã nhớ để ôn lại sau một ngày."],
["Chọn nghĩa","Đọc từ và chọn nghĩa tiếng Việt phù hợp nhất.","school là nơi bạn đến học, nên chọn trường học."],
["Nghe – viết","Nghe từ tiếng Anh, gõ lại từ đó. Bạn có thể nghe nhiều lần.","Với âm /kæt/, hãy viết cat (con mèo)."]
];
lessons.push(["Viết tiếng Anh","Đọc nghĩa tiếng Việt rồi gõ từ tiếng Anh trong sổ. Nộp từng câu để xem đáp án và cập nhật lịch ôn. Không phân biệt chữ hoa, chữ thường.","Với nghĩa “con mèo”, gõ cat. Nếu viết kat, hãy nhớ từ này bắt đầu bằng chữ c."])

// Mỗi chủ đề gồm từ cũ theo tên và các dòng từ mới.
// Cấu trúc dòng: từ | nghĩa | IPA | loại (n, v, a, adv) | ví dụ | cách viết khác (nếu có)
const topics = {
"Giáo dục":`library
borrow
improve
student|học sinh, sinh viên|ˈstjuːdənt|n|I am a student.
teacher|giáo viên|ˈtiːtʃə|n|My teacher is kind.
lesson|bài học|ˈlesən|n|Our lesson starts at ten.
homework|bài tập về nhà|ˈhəʊmwɜːk|n|I do my homework after dinner.
exam|kỳ thi|ɪɡˈzæm|n|My exam is on Friday.
learn|học, tiếp thu|lɜːn|v|I learn five words a day.
course|khóa học|kɔːs|n|The course lasts six weeks.`,
"Gia đình và nhà ở":`family|gia đình|ˈfæməli|n|My family lives in Hue.
parent|cha hoặc mẹ|ˈpeərənt|n|Each child comes with a parent.
sister|chị hoặc em gái|ˈsɪstə|n|My sister is twelve.
brother|anh hoặc em trai|ˈbrʌðə|n|My brother likes music.
kitchen|nhà bếp|ˈkɪtʃɪn|n|Mum is in the kitchen.
bedroom|phòng ngủ|ˈbedruːm|n|My bedroom is small.
garden|khu vườn|ˈɡɑːdən|n|We grow beans in the garden.
neighbour|người hàng xóm|ˈneɪbə|n|My neighbour has a cat.|neighbor
rent|thuê nhà, thuê phòng|rent|v|We rent a flat.
address|địa chỉ|əˈdres|n|What is your home address?`,
"Giao thông và du lịch":`journey
ticket
arrive
station|nhà ga|ˈsteɪʃən|n|The station is near here.
airport|sân bay|ˈeəpɔːt|n|We meet at the airport.
train|tàu hỏa|treɪn|n|I go by train.
flight|chuyến bay|flaɪt|n|Our flight is late.
hotel|khách sạn|həʊˈtel|n|The hotel has a pool.
passport|hộ chiếu|ˈpɑːspɔːt|n|I need my passport.
travel|đi du lịch|ˈtrævəl|v|I travel by bus.`,
"Sức khỏe":`healthy
doctor|bác sĩ|ˈdɒktə|n|I need to see a doctor.
hospital|bệnh viện|ˈhɒspɪtəl|n|She works in a hospital.
medicine|thuốc chữa bệnh|ˈmedsən|n|Take this medicine after lunch.
headache|cơn đau đầu|ˈhedeɪk|n|I have a headache.
exercise|tập thể dục|ˈeksəsaɪz|v|We exercise every day.
tired|mệt mỏi|ˈtaɪəd|a|I feel tired today.
sleep|ngủ|sliːp|v|I sleep for eight hours.
pain|cơn đau|peɪn|n|I have a pain in my back.
nurse|y tá, điều dưỡng|nɜːs|n|My aunt is a nurse.`,
"Đồ ăn và thức uống":`breakfast
lunch|bữa trưa|lʌntʃ|n|Lunch is at noon.
dinner|bữa tối|ˈdɪnə|n|We have dinner at seven.
vegetable|rau củ|ˈvedʒtəbəl|n|A carrot is a vegetable.
fruit|trái cây|fruːt|n|I eat fresh fruit.
rice|gạo, cơm|raɪs|n|We eat rice for lunch.
bread|bánh mì|bred|n|I like bread with butter.
milk|sữa|mɪlk|n|I drink milk every morning.
water|nước uống|ˈwɔːtə|n|Please bring some water.
cook|nấu ăn|kʊk|v|I cook for my family.`,
"Công việc":`job|việc làm|dʒɒb|n|I have a new job.
office|văn phòng|ˈɒfɪs|n|My office is upstairs.
company|công ty|ˈkʌmpəni|n|This company makes bags.
manager|người quản lý|ˈmænɪdʒə|n|The manager is busy.
meeting|cuộc họp|ˈmiːtɪŋ|n|Our meeting ends at two.
salary|tiền lương hàng tháng hoặc năm|ˈsæləri|n|The job pays a good salary.
busy|bận rộn|ˈbɪzi|a|I am busy on Mondays.
work|làm việc|wɜːk|v|I work in a shop.
customer|khách hàng|ˈkʌstəmə|n|A customer needs help.
interview|buổi phỏng vấn|ˈɪntəvjuː|n|My interview is tomorrow.`,
"Môi trường và thời tiết":`environment
weather
rain|mưa|reɪn|n|The rain has stopped.
sunny|có nắng|ˈsʌni|a|It is sunny today.
river|dòng sông|ˈrɪvə|n|The river is long.
forest|khu rừng|ˈfɒrɪst|n|Birds live in the forest.
pollution|sự ô nhiễm|pəˈluːʃən|n|Cars cause air pollution.
recycle|tái chế|ˌriːˈsaɪkəl|v|We recycle paper.
clean|sạch sẽ|kliːn|a|The air is clean.
energy|năng lượng|ˈenədʒi|n|Turn off lights to save energy.`,
"Thành phố và nông thôn":`village
quiet
city|thành phố|ˈsɪti|n|This city is very old.
street|đường phố|striːt|n|I live on this street.
bridge|cây cầu|brɪdʒ|n|We walk across the bridge.
park|công viên|pɑːk|n|Children play in the park.
farm|nông trại|fɑːm|n|My uncle owns a farm.
crowded|đông đúc|ˈkraʊdɪd|a|The bus is crowded.
building|tòa nhà|ˈbɪldɪŋ|n|That building is tall.
traffic|xe cộ lưu thông|ˈtræfɪk|n|There is a lot of traffic.`,
"Mua sắm và tiền bạc":`cheap
expensive|đắt tiền|ɪkˈspensɪv|a|This coat is expensive.
price|giá cả|praɪs|n|What is the price?
money|tiền bạc|ˈmʌni|n|I need some money.
cash|tiền mặt|kæʃ|n|Can I pay in cash?
market|chợ|ˈmɑːkɪt|n|We buy fish at the market.
buy|mua|baɪ|v|I want to buy a bike.
sell|bán|sel|v|They sell fresh bread.
size|kích cỡ|saɪz|n|What size do you need?
receipt|biên lai mua hàng|rɪˈsiːt|n|Please keep your receipt.`,
"Thói quen và sở thích":`usually
enjoy
hobby|sở thích|ˈhɒbi|n|Reading is my hobby.
weekend|cuối tuần|ˌwiːkˈend|n|We swim at the weekend.
music|âm nhạc|ˈmjuːzɪk|n|I love music.
read|đọc|riːd|v|I read before bed.
swim|bơi|swɪm|v|I swim in the pool.
often|thường hay|ˈɒfən|adv|I often visit my aunt.
sometimes|thỉnh thoảng|ˈsʌmtaɪmz|adv|I sometimes play tennis.
relax|thư giãn|rɪˈlæks|v|I relax after work.`
}
