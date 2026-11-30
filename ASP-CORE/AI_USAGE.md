# AI_USAGE – Khai báo sử dụng AI cho bài tập ASP.NET Core MVC

**Sinh viên:** Diệp Hiển Thông – 31241026737
**Phạm vi:** thư mục `ASP-CORE/` của repository `ecommerce-ui-improvement`
**Công cụ AI:** Claude (Anthropic) – ba phiên làm việc ngày 29/11/2026 và 30/11/2026; ChatGPT (OpenAI) – hỗ trợ bước publish lên Somee.

## 1. Những phần AI hỗ trợ

| Hạng mục | Nội dung AI hỗ trợ |
|---|---|
| Phân tích đề | Đọc đề bài 41 trang, lập danh sách vị trí ảnh minh chứng và checklist đối chiếu |
| Mã nguồn tham chiếu | Soạn code tham chiếu cho Models, Validation, Extension, ApplicationDbContext, Program.cs, MoviesController, GenresController, Views/Movies, Views/Genres, _LoginPartial, _Layout theo code mẫu của đề; thay `MSSV_HoVaTen` bằng namespace `_31241026737_DiepHienThong` |
| Rà soát lỗi code mẫu | Chỉ ra và đề xuất cách sửa: (1) namespace không hợp lệ do tên project bắt đầu bằng số; (2) `EmailServiceNew` tạo `MailMessage` ngoài `try` gây lỗi 500 khi chưa cấu hình Email; (3) xóa Genre đang có Movie gây lỗi khóa ngoại; (4) trang Index dạng lưới mất các liên kết quản lý |
| Bảo mật | Đề xuất `.gitignore` loại trừ `appsettings.json`, `bin/`, `obj/`, thư mục publish, file nén; tạo `appsettings.example.json` không chứa thông tin thật |
| Tài nguyên | Ảnh mặc định `no-image.jpg` và 5 ảnh poster minh họa tự vẽ bằng script (không dùng poster phim thật) |
| Báo cáo | Dựng khung báo cáo; ở phiên 30/11/2026 chuẩn hóa định dạng (chú thích hình/bảng, căn lề, bảng, ngắt trang), viết lại các đoạn mô tả theo đúng ảnh minh chứng em đã chụp, che mật khẩu ứng dụng Gmail còn lộ trong Hình 9.1 |
| Triển khai | Phân tích bản publish (`MovieStore_Publish.zip`, khoảng 157 MB, 661 file) và xác định nguyên nhân khả dĩ khiến website trên Somee chưa chạy là vượt hạn mức 150 MB; tạo bản publish rút gọn khoảng 53 MB và hướng dẫn triển khai lại |
| Tài liệu | README.md, CHECKLIST.md, AI_USAGE.md |

## 2. Giới hạn của phần AI hỗ trợ

- Môi trường của Claude không có .NET SDK và không truy cập được Somee, nên AI không build, không chạy, không kiểm thử ứng dụng và không triển khai website. Bản publish rút gọn do AI tạo bằng cách lược bỏ file từ bản publish của em, chưa được AI chạy thử.
- AI không chụp và không tạo ảnh minh chứng. Toàn bộ ảnh trong báo cáo do em tự chụp trên máy; AI chỉ che phần mật khẩu trong Hình 9.1.
- AI không commit, không push lên GitHub và không truy cập tài khoản Somee, Gmail của em.

## 3. Phần em tự thực hiện và kiểm tra

| Hạng mục | Kết quả | Minh chứng |
|---|---|---|
| Cài môi trường, tạo dự án bằng `dotnet new mvc`, cài package/tool 10.0.* | Đã làm | Hình 1.1, 2.1–2.4 |
| Tạo CSDL Somee, chạy 4 migration (InitialCreate, Movie, HoaDon, Shipping) | Đã làm | Hình 3.1–3.4, 4.3, 5.5, 8.1 |
| Đăng ký, xác nhận tài khoản; kiểm tra dữ liệu bằng SSMS | Đã làm | Hình 4.4–4.7 |
| Scaffold, đối chiếu code, build thành công | Đã làm | Hình 5.3, 6.1 |
| Tạo thể loại, phim, upload ảnh | Đã làm (1 thể loại, 1 phim) | Hình 6.2, 7.3–7.6 |
| Giỏ hàng, Checkout, email xác nhận | Đã làm | Hình 8.5, 9.2–9.4 |
| Publish, tạo website Somee, upload | Đã làm; website chưa hoạt động | Hình 10.1–10.6 |
| Nhập đủ ≥ 5 phim, ≥ 3 thể loại | Chưa | |
| Đưa thư mục ASP-CORE lên GitHub | Chưa | |

## 4. Cam kết

Em sử dụng AI để hỗ trợ soạn code và trình bày. Em tự thực hiện các bước trên máy, tự chụp ảnh minh chứng, hiểu và chịu trách nhiệm về toàn bộ mã nguồn và báo cáo nộp lên LMS.
