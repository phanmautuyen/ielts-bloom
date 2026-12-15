# IELTS Bloom

Web tự học cho một người, giao diện tiếng Việt và bài tập nền tảng A2. Các bài luyện được rút ngắn, không dùng để dự đoán điểm thi.

## Chạy thử

Trên máy tính, giải nén và mở index.html. Giữ nguyên các thư mục đi kèm. Để mic hoạt động ổn định trên điện thoại, dùng HTTPS. Khi được hỏi, chỉ cấp quyền mic cho trang nếu muốn ghi âm.

## GitHub Pages

1. Tạo kho trên GitHub. Tải toàn bộ nội dung đã giải nén vào thư mục gốc của nhánh main. Đảm bảo index.html nằm ở gốc và các tệp MP3 nằm trong audio.
2. Trong Settings → Pages, chọn Deploy from a branch, chọn main và /(root), rồi Save.
3. Khi GitHub báo triển khai xong, dùng Visit site. Website có thể công khai. Không tải tệp sao lưu cá nhân hoặc ghi âm lên kho.

## Dữ liệu cá nhân

Hãy dùng Sao lưu → Xuất JSON trước khi chuyển thiết bị, chuyển địa chỉ web, đổi trình duyệt hoặc xóa dữ liệu. Trên trang mới, dùng Nhập JSON. Nhập sẽ thay thế dữ liệu hiện tại. Không có đồng bộ tự động. Dữ liệu được lưu trong localStorage theo trình duyệt và địa chỉ gốc. Chế độ riêng tư có thể xóa dữ liệu khi thoát.

Bản ghi âm chỉ giữ trong bài đang mở. Chọn Tải bản ghi trước khi ghi lại hoặc rời bài. Bản ghi không nằm trong JSON. Khi tra từ, từ tra được gửi tới MyMemory và dictionaryapi.dev. Nếu dịch vụ không trả kết quả, có thể tự nhập.

## Học mỗi ngày

- Từ mới được tính ở lần đầu đánh giá thẻ hoặc nộp câu viết Việt → Anh. Một từ chỉ tính một lần trong ngày.
- Nộp một bài Listening hoặc Reading có câu trả lời. Hoàn thành một bài Writing hoặc Speaking.
- Mỗi ngày theo giờ thiết bị, ôn một từ hoặc hoàn thành một bài để giữ chuỗi. Chuỗi hôm qua được giữ cho đến hết hôm nay.
- Bài viết tự lưu trong lúc gõ. Các đoạn mẫu ở mức A2. Khi thi thật, Task 1 tối thiểu 150 từ, Task 2 tối thiểu 250 từ.

## Thêm bài

- data.js chứa từ vựng.
- practice-data.js chứa Listening và Reading.
- productive-data.js chứa Writing và Speaking.

Sao chép cấu trúc một bài cùng dạng, đặt mã mới duy nhất. Với Listening, thêm audio/MA.mp3 để dự phòng khi máy không có giọng đọc. Với Speaking, thêm audio/MAq.mp3 cho câu hỏi và audio/MA.mp3 cho bài mẫu. Thay MA bằng mã bài. Âm thanh mẫu được tổng hợp bằng Piper với giọng en_US-ljspeech-medium. Xem LICENSES.txt về phông chữ và biểu tượng.

## Gia sư Gemini qua Cloudflare Workers

AI là tùy chọn. Bạn vẫn học được khi chưa thiết lập. Cần kết nối mạng và trang HTTPS. Mở nút AI → Kết nối Gemini để chép mã Worker và tạo mã riêng. Bạn có thể dùng cùng một Worker cho điện thoại và máy tính.

1. Trong https://aistudio.google.com/apikey tạo khóa cho dự án Gemini API. Dùng dự án chưa bật thanh toán nếu muốn chỉ dùng hạn mức miễn phí. Kiểm tra https://ai.google.dev/gemini-api/docs/pricing và thông báo về quyền riêng tư của Google. Mô hình mặc định là gemini-3.1-flash-lite. Hạn mức và khả năng cung cấp phụ thuộc tài khoản, khu vực và thời điểm.
2. Trong https://dash.cloudflare.com/ tạo Worker Hello World. Vào Edit code, thay toàn bộ mã bằng nội dung worker.mjs trong ZIP hoặc dùng nút Chép mã Worker, rồi Deploy. Worker chạy độc lập với GitHub Pages.
3. Vào Settings → Variables and Secrets trên Worker. Tạo Secret GEMINI_API_KEY chứa khóa Google. Tạo Secret BLOOM_TOKEN chứa chuỗi ngẫu nhiên 48 ký tự do nút Tạo mã kết nối riêng trong web sinh ra. Lưu chuỗi đó trong trình quản lý mật khẩu. Không dùng chung hai giá trị. Không đưa bí mật vào mã nguồn hoặc gửi qua chat.
4. Thêm Text ALLOWED_ORIGIN, điền đúng địa chỉ gốc HTTPS của trang học. Với https://ten.github.io/ielts/ chỉ điền https://ten.github.io. Nhiều địa chỉ gốc phân cách bằng dấu phẩy. Không thêm dấu / cuối. Nếu chuyển từ bản xem thử sang GitHub Pages, nhớ cập nhật biến này. Nên chỉ dùng địa chỉ gốc của trang bạn quản lý. Tùy chọn Text GEMINI_MODEL để đổi sang một mã mô hình Gemini hỗ trợ văn bản và âm thanh khi cần. Bấm Deploy sau khi đặt biến.
5. Mở trang học, bấm AI → Kết nối Gemini. Nhập địa chỉ https://ten-worker.ten-tai-khoan.workers.dev và BLOOM_TOKEN, bấm Kiểm tra và kết nối. Yêu cầu thử sẽ dùng một lượt Gemini. Không nhập khóa Google vào trang học. Đóng phiên trình duyệt thì cần nhập lại mã kết nối. Muốn vô hiệu hóa mã trên mọi máy hãy thay BLOOM_TOKEN trên Worker.
6. Nhấn AI để trò chuyện. Nút Lộ trình của tôi ở Hôm nay dùng số liệu tổng hợp. Mở từ để giải thích, nộp bài nghe hoặc đọc để nhờ giải thích, viết Task 1/2 để nhận góp ý, hoặc dừng ghi âm rồi yêu cầu nhận xét bài nói tối đa 3 phút. Chỉ khi bấm gửi, nội dung tương ứng mới qua Worker đến Google. Với gói miễn phí, nội dung có thể được dùng cải thiện mô hình. Hạn chế thông tin cá nhân. Trò chuyện không được sao lưu.

Nếu gặp lỗi kết nối, kiểm tra địa chỉ trang học với ALLOWED_ORIGIN, đường dẫn gốc workers.dev và việc triển khai các biến. Với lỗi 401 kiểm tra mã riêng. Với lỗi 429 kiểm tra hạn mức. Không cần bật thanh toán để chạy chức năng học cơ bản.
