// Mỗi dạng gồm hướng dẫn, ví dụ, giải thích, khung bài, tiêu chí tự kiểm và các bài.
// Bài gồm mã, tên, đề, bài mẫu, nhận xét, bảng số liệu (nếu có).
const units=[
{title:'Xếp câu',guide:'Tìm chủ ngữ trước, sau đó tìm động từ. Chọn từng cụm từ để tạo câu. Chạm lại một cụm đã chọn để bỏ nó.',
example:'a book / I / every night / read → I read a book every night.',
why:'I là người thực hiện, read là hành động, a book là vật được đọc. Đặt thời gian ở cuối câu.',
frame:'Ai + làm gì + đối tượng + nơi chốn hoặc thời gian.',
checks:['Chủ ngữ đứng trước động từ.','Động từ phù hợp với chủ ngữ.','Câu bắt đầu bằng chữ hoa và có dấu chấm.'],
sets:[
['order1','Thói quen buổi sáng','Tôi ăn sáng lúc bảy giờ. Đặt thời gian cuối câu.','I|have|breakfast|at seven.','Dùng “have breakfast” để nói ăn sáng. Trước giờ cụ thể dùng “at”.'],
['order2','Đến trường','Em gái tôi đi bộ đến trường mỗi ngày. Đặt thời gian cuối câu.','My sister|walks|to school|every day.','My sister tương ứng với she nên thêm s vào walk. “Every day” chỉ tần suất.'],
['order3','Học ở thư viện','Chúng tôi học tiếng Anh trong thư viện. Đặt nơi chốn cuối câu.','We|study|English|in the library.','Sau We dùng study. Đặt môn học sau động từ và cụm chỉ nơi chốn cuối câu.']
]},
{title:'Task 1',guide:'Đọc tên bảng, đơn vị và thời gian. Viết một câu giới thiệu, một câu tổng quan rồi so sánh những số liệu nổi bật. Không suy đoán nguyên nhân.',
example:'Students in 2020 and 2022 · 20 → 35. The number of students rose from 20 in 2020 to 35 in 2022.',
why:'Rose là quá khứ của rise. “From … to …” chỉ giá trị đầu và cuối, còn “by 15” chỉ mức tăng.',
frame:'The table shows …\nOverall, …\nIn …, the figure for … was …\nBy …, it rose / fell to …, while …',
checks:['Đã nêu đối tượng, năm và đơn vị.','Có câu Overall nêu xu hướng chung.','Đã so sánh số liệu chính xác.','Đã kiểm tra thì quá khứ và số nhiều.'],
sets:[
['travel1','Đi học bằng gì?','The table shows how 100 students travelled to school. Summarise the main features and make comparisons.','The table shows how 100 students travelled to school in 2015 and 2025. Overall, more students took the bus in 2025. The number of bus users rose from 40 to 55. In contrast, the number of walkers fell from 35 to 25. Cycling also became less common, falling from 25 students to 20.','Xe buýt là hình thức duy nhất tăng. “In contrast” giúp chuyển sang xu hướng ngược lại. Hai cột đều có tổng 100 học sinh.',[['Students','2015','2025'],['Bus',40,55],['Walking',35,25],['Bicycle',25,20]]],
['books1','Sách được mượn','The table shows the number of books borrowed from a library. Summarise the main features and make comparisons.','The table compares library loans in 2022 and 2023. Overall, people borrowed more books in every group. Story books were the most popular in both years. Their number rose from 80 to 100. Science books increased from 30 to 60, while history books rose slightly from 20 to 25.','Sách truyện đứng đầu cả hai năm. Sách khoa học tăng gấp đôi, còn sách lịch sử chỉ tăng 5 cuốn. Dùng “slightly” cho mức tăng nhỏ.',[['Books','2022','2023'],['Stories',80,100],['Science',30,60],['History',20,25]]],
['water1','Nước sử dụng mỗi ngày','The table shows daily water use per person in three towns. Summarise the main features and make comparisons.','The table shows daily water use in litres per person in three towns. Overall, water use fell in two towns and stayed the same in one. In Hill, it dropped from 150 litres in 2010 to 120 in 2020. Lake saw a smaller fall, from 130 to 120 litres. The figure for Park remained at 100 litres.','Hill giảm 30 lít, Lake giảm 10 lít. “Remained at” mô tả số liệu không đổi của Park.',[['Litres/person','2010','2020'],['Hill',150,120],['Lake',130,120],['Park',100,100]]]
]},
{title:'Task 2',guide:'Gạch chân ý chính trong đề. Nêu quan điểm rõ ràng, giải thích từng lý do bằng một ví dụ gần gũi và nhắc lại ý chính ở kết bài.',
example:'Is walking good for students? I think walking is useful because it helps students stay active. For example, I walk to school every morning.',
why:'Câu đầu trả lời trực tiếp và nêu lý do sau because. Câu thứ hai minh họa bằng một thói quen cụ thể.',
frame:'I agree / disagree that …\nFirst, … because … For example, …\nSecond, … This means …\nIn conclusion, I believe …',
checks:['Đã trả lời đúng câu hỏi và nêu quan điểm.','Mỗi ý chính có lý do.','Có ví dụ cụ thể.','Kết bài nhất quán với mở bài.'],
sets:[
['school2','Học nấu ăn','All students should learn to cook at school. Do you agree or disagree?','I agree that schools should teach cooking. First, students can make healthy meals. For example, they can learn to make vegetable soup instead of buying fast food. Second, cooking can save money. Students can take lunch from home. For these reasons, I think cooking is a useful school subject.','Hai lý do là sức khỏe và chi phí. Mỗi lý do có một hành động cụ thể đi kèm.'],
['bus2','Xe buýt miễn phí','City buses should be free for everyone. Do you agree or disagree?','I agree that city buses should be free. First, families can save money on travel. For example, parents with three children pay for many tickets every day. Second, more people may leave their cars at home. This can reduce traffic in busy streets. In conclusion, free buses could help families and cities.','Mẫu chuyển từ lợi ích cho gia đình sang lợi ích cho thành phố. May và could diễn đạt khả năng.'],
['phone2','Điện thoại trong lớp','Students should never use phones in class. Do you agree or disagree?','I disagree with a complete ban on phones in class. Phones can help students learn. For example, they can check a new word in a dictionary. Phones are also useful for taking photos of class notes. However, students should only use them when the teacher agrees. I believe clear rules are better than a ban.','Bài phản đối việc cấm hoàn toàn nhưng vẫn thừa nhận cần có quy định. “However” giới thiệu điều kiện này.']
]},
{title:'Part 1',guide:'Trả lời trong hai hoặc ba câu về bản thân. Nêu câu trả lời trực tiếp rồi thêm một lý do hoặc chi tiết.',
example:'Do you like music? Yes, I do. I listen to pop music on the bus.',
why:'Câu đầu trả lời có hoặc không. Câu sau thêm thể loại nhạc và nơi nghe.',
frame:'I usually … / Yes, I do. / No, I don’t.\nI like … because …\nFor example, …',
checks:['Đã trả lời đúng câu hỏi.','Có thêm lý do hoặc chi tiết.','Đã nghe lại và kiểm tra phát âm.'],
sets:[
['home3','Nơi bạn sống','Where do you live?','I live in a small town near the sea. I like it because the streets are quiet.','Nêu nơi sống trước rồi thêm một lý do yêu thích.'],
['food3','Bữa sáng','What do you usually have for breakfast?','I usually have bread and eggs. I also drink a glass of milk before school.','Usually diễn tả thói quen. Câu sau bổ sung đồ uống và thời gian.'],
['free3','Thời gian rảnh','What do you do in your free time?','I often read short stories. They help me relax after work.','Câu đầu nêu hoạt động. They ở câu sau thay cho short stories.']
]},
{title:'Part 2',guide:'Chuẩn bị trong 1 phút. Ghi một từ khóa cho mỗi gợi ý, sau đó kể theo thứ tự. Khi đã quen, hãy nói liên tục từ 1 đến 2 phút.',
example:'Describe a gift. My brother gave me a blue bag last year. I use it every day because it is light.',
why:'Bài nói nêu món quà, người tặng, thời điểm và lý do sử dụng. Khi luyện dài hơn, hãy kể thêm một kỷ niệm.',
frame:'I’d like to talk about …\nI first …\nI usually …\nI remember one day …\nIt is special to me because …',
checks:['Đã giới thiệu chủ đề.','Đã trả lời từng gợi ý.','Đã kể một chi tiết cá nhân và nêu cảm xúc.'],
sets:[
['place4','Một nơi yêu thích','Describe a place you like. Say where it is, who you go with, what you do there and why you like it.','I would like to talk about a park near my house. I go there with my sister on Sundays. We walk around the lake and watch the birds. Last week, we saw three baby ducks. I love this park because I feel calm there.','Bài đi từ địa điểm tới người đi cùng, hoạt động, một kỷ niệm và cảm xúc.'],
['friend4','Một người bạn','Describe a friend. Say who this person is, how you met, what you do together and why you like this friend.','My friend is Anna. We met at school two years ago. We sat next to each other in English class. Now we study together every Friday. I like Anna because she is patient. She always helps me with difficult words.','Dùng quá khứ để kể lần đầu gặp và hiện tại cho thói quen bây giờ.'],
['trip4','Một chuyến đi','Describe a trip you enjoyed. Say where you went, when you went, what you did and why you enjoyed it.','Last summer, I went to a small village with my family. We stayed there for two days. We rode bikes and visited a farm. I fed a cow for the first time. I enjoyed the trip because I tried something new.','Các động từ went, stayed, rode và fed giúp kể chuyến đi trong quá khứ.']
]},
{title:'Part 3',guide:'Nói về mọi người hoặc xã hội. Nêu nhận định, giải thích nguyên nhân, đưa ví dụ và thêm một góc nhìn khác nếu phù hợp.',
example:'Why do people exercise? Many people exercise to stay healthy. For example, older people often walk in parks.',
why:'Đây là câu hỏi chung. Dùng many people rồi đưa một nhóm cụ thể làm ví dụ.',
frame:'I think …\nOne reason is that …\nFor example, …\nHowever, …',
checks:['Đã nêu nhận định chung.','Đã giải thích bằng một lý do.','Có ví dụ hoặc so sánh.'],
sets:[
['park5','Không gian xanh','Why do cities need parks?','I think cities need parks because people need space to relax. For example, children can play outside and adults can walk after work. Trees also help keep streets cool.','Nêu nhu cầu chung trước, sau đó minh họa bằng hai nhóm tuổi.'],
['tech5','Công nghệ và học tập','How does technology help students learn?','Technology helps students find information quickly. For example, they can watch a short video about science. They can also listen to English at home. However, they need to choose good sources.','Hai ví dụ làm rõ lợi ích. Câu cuối bổ sung một lưu ý về nguồn tin.'],
['transport5','Giao thông công cộng','Why do some people prefer buses to cars?','One reason is cost. A bus ticket is often cheaper than fuel and parking. People can also read on the bus. However, buses can be slow when the roads are busy.','Cheaper than dùng để so sánh. However mở đầu cho hạn chế của xe buýt.']
]}
]
