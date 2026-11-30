# AI_USAGE – Ghi nhận sử dụng AI cho bài tập ASP.NET Core MVC

**Sinh viên:** Diệp Hiển Thông – 31241026737
**Công cụ AI:** Claude (Anthropic), hai phiên làm việc ngày 29/11/2026
**Phạm vi:** thư mục `ASP-CORE/` của repository `ecommerce-ui-improvement`

> Nếu repository đã có `AI_USAGE.md` ở thư mục gốc, hãy chép mục dưới đây vào file đó dưới tiêu đề "Bài tập cá nhân ASP.NET Core MVC". Claude không đọc được repository nên chưa cập nhật file gốc.

## 1. Những phần Claude hỗ trợ

| Hạng mục | Claude đã làm |
|---|---|
| Phân tích đề | Đọc 41 trang đề bài, lập danh sách 50 vị trí [Hình x.y] và 7 ảnh bắt buộc ở mục 14, lập checklist đối chiếu |
| Mã nguồn | Soạn các file Models, Validation, Extension, Data/ApplicationDbContext, Program.cs, MoviesController, GenresController, Views/Movies/*, Views/Genres/*, _LoginPartial.cshtml, custom.css theo code mẫu của đề; thay `MSSV_HoVaTen` bằng namespace `_31241026737_DiepHienThong` |
| Rà soát lỗi | Phát hiện và sửa: (1) namespace không hợp lệ do tên project bắt đầu bằng số; (2) `EmailServiceNew` tạo `MailMessage` ngoài `try` gây lỗi 500 khi chưa cấu hình Email; (3) xóa Genre đang có Movie gây lỗi khóa ngoại; (4) trang Index dạng lưới mất các link quản lý |
| Bảo mật | `.gitignore` loại trừ `appsettings.json`, `bin/`, `obj/`, `publish/`; tạo `appsettings.example.json` không chứa thông tin thật |
| Tài liệu | README.md, CHECKLIST.md, AI_USAGE.md |
| Báo cáo | Khung báo cáo Word theo định dạng bài nộp trước của sinh viên, gồm 57 ô chèn ảnh có hướng dẫn chụp; script `chen_anh_vao_word.py` tự chèn ảnh theo tên file |
| Tài nguyên | Ảnh mặc định `wwwroot/images/no-image.jpg` (ảnh xám chữ "NO IMAGE" do script tạo) |
| Phiên 2 – mã nguồn | Bổ sung các file của template để thư mục `SourceCode/` thành dự án đầy đủ: `.csproj` (net10.0, Nullable disable, RootNamespace, package 10.0.*), `launchSettings.json`, `_Layout.cshtml` (footer MSSV – Họ tên, menu Phim/Thể loại, Bootstrap qua CDN), `_ViewImports`, `_ViewStart`, `_ValidationScriptsPartial`, `HomeController`, `ErrorViewModel`, Views/Home, Error, `site.css`, `site.js` |
| Phiên 2 – dữ liệu mẫu | 4 thể loại, 5 phim (README 5.5, `SeedData.sql`) và 5 ảnh poster minh họa tự vẽ bằng script (`wwwroot/images/posters/`), không dùng poster phim thật |
| Phiên 2 – báo cáo | Xóa khung ghi chú, 57 khung ảnh nét đứt và các dòng "Cần chụp/Hướng dẫn"; bỏ viền 456 dòng code/lệnh (giữ font Consolas); thay mọi `[Cần bổ sung]` bằng nội dung thật hoặc ghi "chưa kiểm chứng"; điền Bảng 3 bằng dữ liệu dự kiến; viết lại Kết luận theo đúng trạng thái; viết lại `chen_anh_vao_word.py` cho định dạng chú thích mới |

## 2. Những phần Claude KHÔNG thực hiện / chưa kiểm chứng

Môi trường của Claude **không có .NET SDK**, không cài thêm được phần mềm và bị chặn mạng tới NuGet, trang tải .NET, Somee và GitHub. Ở phiên 2, cuộc trò chuyện cũng chưa được liên kết với máy tính của sinh viên nên Claude không dùng được Terminal, trình duyệt hay Computer Use trên máy đó. Vì vậy:

- Chưa chạy bất kỳ lệnh `dotnet` nào (new, add package, ef migrations, aspnet-codegenerator, build, run, publish).
- **Mã nguồn chưa được biên dịch.** Code được viết và rà soát thủ công, có thể còn lỗi biên dịch nhỏ cần sửa trên máy.
- Chưa tạo migration. Thư mục `Migrations/` phải do `dotnet ef` sinh trên máy sinh viên.
- Chưa kết nối Somee, chưa tạo CSDL, chưa đăng ký user, chưa gửi email, chưa triển khai website.
- **Không chụp ảnh minh chứng nào và không tạo ảnh hay log giả.** Mọi ảnh trong báo cáo do sinh viên tự chụp.
- Không đọc README/AI_USAGE hiện có của repository, không commit, không push.
- Không xác minh được URL website và URL GitHub, nên báo cáo chưa ghi URL Somee.

## 3. Phần sinh viên tự thực hiện và kiểm tra (cập nhật sau khi làm)

| Hạng mục | Đã làm | Ghi chú |
|---|---|---|
| Tạo dự án bằng `dotnet new`, cài package/tool 10.0.* | [ ] | |
| Đối chiếu code scaffold với code tham chiếu, build thành công | [ ] | Ghi lỗi build nếu có |
| Tạo CSDL Somee, chạy 4 migration | [ ] | |
| Kiểm thử CRUD Genre/Movie, upload ảnh | [ ] | |
| Kiểm thử giỏ hàng, Checkout, email | [ ] | |
| Publish và chạy trên Somee | [ ] | URL: |
| Chụp 57 ảnh, chèn vào báo cáo, điền các mục [Cần bổ sung] | [ ] | |
| Kiểm tra lại toàn bộ nội dung báo cáo trước khi nộp | [ ] | |

## 4. Cam kết

Em sử dụng AI để hỗ trợ soạn code và trình bày. Em tự thực hiện các bước trên máy, tự chụp ảnh minh chứng, hiểu và chịu trách nhiệm về toàn bộ mã nguồn và báo cáo nộp lên LMS.
