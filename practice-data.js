// Mỗi dạng có hướng dẫn, ví dụ và danh sách bài.
// Bài gồm mã riêng, tiêu đề, nội dung, câu hỏi.
// Câu hỏi gồm đề, đáp án (ngăn cách cách viết bằng |), giải thích và lựa chọn nếu có.
const practice=[
{
 title:"Điền biểu mẫu", instruction:"Điền một từ hoặc một số vào mỗi ô.",
 guide:"Đọc tên từng ô trước khi nghe. Đoán xem bạn cần ghi tên, ngày hay số. Nếu người nói sửa thông tin, hãy lấy thông tin cuối cùng.",
 example:"The class starts on Monday. Sorry, I mean Tuesday.",
 solution:"Start day → Tuesday. Cụm “I mean” báo hiệu người nói sửa ngày từ thứ Hai sang thứ Ba.",
 sets:[
 ["club","Đăng ký câu lạc bộ",
 "Hello, I want to join the sports club. My first name is Anna. That's A, N, N, A. I'm nineteen years old. I play tennis at school, but here I want to try swimming. I have lessons on Friday, so I can start on Saturday. Please send the details by email.",
 [["First name","Anna","Tên được đánh vần A, N, N, A."],["Age","19|nineteen","“Nineteen years old” là 19 tuổi."],["Sport at the club","swimming","Anna chơi tennis ở trường và muốn thử bơi ở câu lạc bộ."],["Start day","Saturday","Thứ Sáu còn bận học nên Anna bắt đầu vào thứ Bảy."]]],
 ["room","Đặt phòng khách sạn",
 "Good morning. This is Ben White. My family name is White. That's W, H, I, T, E. I'd like to book a double room for two people. We plan to stay for three nights. We arrive on Thursday evening. Could we have a room with a view of the lake, please?",
 [["Family name","White","White là họ, còn Ben là tên."],["Room type","double","“A double room” là phòng đôi."],["Number of nights","3|three","Two là số khách. Three là số đêm."],["Arrival day","Thursday","“We arrive on Thursday evening” nghĩa là họ đến tối thứ Năm."]]],
 ["visit","Chuyến tham quan của lớp",
 "Here are the details for our school trip. We will visit the science museum on Tuesday. Our group has thirty students and two teachers. Please meet at the library, not at the school gate. The bus leaves at nine. Bring a sandwich for lunch. You can get water on the bus.",
 [["Day of trip","Tuesday","Ngày tham quan được nói ngay sau “science museum”."],["Number of students","30|thirty","Chỉ tính 30 học sinh, không tính hai giáo viên."],["Meeting place","library","Điểm hẹn là thư viện, cổng trường đã bị loại trừ."],["Food to bring","sandwich","Cần tự mang bánh mì kẹp cho bữa trưa. Trên xe đã có nước."]]]
 ]},
{
 title:"Trắc nghiệm",instruction:"Chọn một đáp án đúng cho mỗi câu.",
 guide:"Đọc câu hỏi và so sánh các lựa chọn. Nghe cả câu, nhất là phần sau but hoặc so. Một từ xuất hiện trong bài nghe chưa chắc là đáp án.",
 example:"I often take the bus, but today I walked to school.",
 solution:"How did the speaker get to school today? → On foot. “Walked” là đi bộ. Xe buýt chỉ là thói quen.",
 sets:[
 ["library","Thư viện mới",
 "Welcome to our new library. On weekdays we open at eight, but on Saturdays we open at ten. The ground floor has children's books. For a quiet place to study, go up to the first floor. You can borrow six books at a time. You can keep them for two weeks. To join, bring your student card. We don't need a photo.",
 [["When does the library open on Saturdays?","At ten","Sau “but” là giờ mở cửa riêng cho thứ Bảy.",["At eight","At nine","At ten"]],["Where is the quiet study area?","On the first floor","“Go up to the first floor” chỉ nơi học yên tĩnh.",["On the ground floor","On the first floor","Outside"]],["How long can you keep books?","Two weeks","Six là số sách được mượn. Two weeks là thời hạn.",["Two weeks","Six days","One month"]],["What do students need to join?","A student card","Thư viện yêu cầu thẻ sinh viên và nói rõ không cần ảnh.",["A photo","A student card","A passport"]]]],
 ["garden","Vườn cộng đồng",
 "Our community garden is behind the train station, near the park. Volunteers meet on Sunday mornings. Last year we grew flowers. This year we are growing vegetables for a local school. We have tools and gloves for everyone. Please bring your own water because there is no shop nearby.",
 [["Where is the garden?","Behind the station","“Behind” nghĩa là phía sau. Vườn chỉ nằm gần công viên.",["In the park","Behind the station","At school"]],["When do volunteers meet?","Sunday morning","“On Sunday mornings” là vào các sáng Chủ nhật.",["Saturday morning","Sunday afternoon","Sunday morning"]],["What are they growing this year?","Vegetables","Hoa là của năm ngoái. Năm nay nhóm trồng rau.",["Vegetables","Flowers","Trees"]],["What should volunteers bring?","Water","Dụng cụ và găng tay có sẵn. Mỗi người cần mang nước.",["Gloves","Water","Tools"]]]],
 ["course","Lớp học buổi tối",
 "Hi Sam, it's Lucy. I found a cooking class for beginners at the college. It runs for six weeks. I wanted the Monday class, but it was full, so I joined the Wednesday class. Each lesson starts at seven and ends at nine. The price includes all the food, but you need to buy a notebook.",
 [["Who is the course for?","Beginners","“For beginners” là dành cho người mới bắt đầu.",["Teachers","Beginners","Professional cooks"]],["Which class did Lucy join?","Wednesday","Lớp thứ Hai đã đầy nên Lucy đăng ký thứ Tư.",["Monday","Tuesday","Wednesday"]],["How long is each lesson?","Two hours","Từ 7 giờ đến 9 giờ là hai tiếng. Sáu tuần là cả khóa.",["Two hours","Six hours","One hour"]],["What must Lucy buy?","A notebook","Thức ăn đã gồm trong học phí. Lucy cần mua vở.",["Food","A notebook","A knife"]]]]
 ]},
{
 title:"True / False / Not Given",instruction:"Chọn True (đúng), False (trái với bài) hoặc Not Given (thiếu thông tin).",
 guide:"Tìm câu nói về cùng chủ đề rồi so sánh chi tiết. Chỉ chọn False khi bài cho thông tin trái ngược. Nếu chưa đủ dữ kiện để kết luận, chọn Not Given.",
 example:"The café opens at eight. → The café closes at five.",
 solution:"Not Given. Bài cho biết giờ mở cửa nhưng không nói giờ đóng cửa.",
 sets:[
 ["cycle","Xe đạp trong trường",
 "Green College has a bike service for students. It started in 2021 with 20 bikes. Today there are 60 bikes at three stations. Students can use a bike for one hour without paying. After the first hour, they pay two pounds per hour. Students can return a bike to any of the three stations. Staff check the bikes every Friday.",
 [["The service began in 2021.","True","“Started in 2021” cùng nghĩa với “began in 2021”."],["There are 20 bikes now.","False","Ban đầu có 20 xe. Hiện tại có 60 xe."],["The bikes are blue.","Not Given","Bài không nêu màu xe."],["Students can ride for free for the first hour.","True","“Without paying” nghĩa là miễn phí."]]],
 ["bees","Ong trong thành phố",
 "Some cities have gardens on the roofs of buildings. These gardens provide food for bees. In one study, students watched bees in four roof gardens for six weeks. They counted more bees in the morning than in the afternoon. The garden with the most flowers had the highest number of bees. The students did not collect honey.",
 [["All four gardens were on the ground.","False","Cả bốn vườn đều ở trên mái nhà."],["The study lasted six weeks.","True","Cụm “for six weeks” cho biết thời gian nghiên cứu."],["The students worked at weekends.","Not Given","Bài chỉ cho biết số tuần, không nêu ngày trong tuần."],["There were more bees in the afternoon than in the morning.","False","Bài nói buổi sáng có nhiều ong hơn buổi chiều."]]],
 ["meals","Bữa trưa ở trường",
 "In September, a small school started a new lunch project. Every Wednesday, students eat a meal without meat. The school buys vegetables from two local farms. Students can choose between soup and rice with vegetables. Both meals cost the same. Teachers ask students about the food at the end of each month.",
 [["The project started in September.","True","“In September” cho biết tháng bắt đầu."],["The school grows all its own vegetables.","False","Trường mua rau từ hai nông trại địa phương."],["Soup costs less than rice with vegetables.","False","“Cost the same” nghĩa là hai món bằng giá."],["Most students prefer soup.","Not Given","Có hai món để chọn nhưng bài không cho biết món nào được thích hơn."]]]
 ]},
{
 title:"Điền từ",instruction:"Mỗi chỗ trống điền đúng một từ lấy từ bài đọc.",
 guide:"Đọc hai bên chỗ trống để đoán loại từ. Tìm câu có ý tương tự trong bài, chép nguyên từ rồi kiểm tra số ít và số nhiều.",
 example:"The centre offers free classes. → The classes are ___.",
 solution:"Điền free. Sau “are” cần tính từ mô tả các lớp học. “Free” ở đây nghĩa là miễn phí.",
 sets:[
 ["rain","Thu gom nước mưa",
 "In dry months, many families need extra water for their gardens. A simple system collects rain from the roof of a house. Water travels through a pipe into a large tank. A cover keeps leaves out of the tank. Families use the water for plants. They do not drink it because it may contain dirt.",
 [["Rain falls on the ___ of the house.","roof","“From the roof of a house” cho biết nơi hứng nước."],["Water flows through a ___ before it reaches the tank.","pipe","“Travels through” và “flows through” cùng mô tả nước đi qua ống."],["A cover stops ___ from entering the tank.","leaves","“Keeps leaves out” nghĩa là ngăn lá lọt vào. Cần dạng số nhiều."],["Families use the collected water for ___.","plants","“Use the water for plants” là dùng nước cho cây."]]],
 ["birds","Chim di cư",
 "Every autumn, some birds leave northern Europe. They fly south because food becomes hard to find. Many birds travel at night. They use the stars to find their way. During the day, they rest near lakes and eat insects. In spring, the birds return north to build nests and lay eggs.",
 [["The birds leave northern Europe in ___.","autumn","“Every autumn” là mỗi mùa thu."],["Many birds fly at ___.","night","“Travel at night” là di chuyển vào ban đêm."],["The birds use the ___ to help them find their way.","stars","Chim dựa vào các ngôi sao để tìm đường."],["The birds rest close to ___ during the day.","lakes","“Close to” cùng nghĩa với “near”. Giữ nguyên dạng số nhiều."]]],
 ["books","Thư viện lưu động",
 "In a mountain area, some villages are far from the town library. A special bus brings books to these villages twice a month. It stops outside the school in each village. Children can borrow stories and adults can borrow magazines. A small computer on the bus keeps a record of each loan. The service is free for everyone.",
 [["A ___ carries books to villages.","bus","“A special bus brings books” mô tả phương tiện chở sách."],["In each village, the vehicle stops outside the ___.","school","“Stops outside the school” là dừng bên ngoài trường."],["Adults can take home ___.","magazines","Người lớn mượn tạp chí. Truyện dành cho trẻ em."],["A ___ records the loans.","computer","“Keeps a record” cùng nghĩa với động từ “records”."]]]
 ]}
]
