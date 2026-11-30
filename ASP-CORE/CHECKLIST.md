# CHECKLIST – Đối chiếu yêu cầu đề bài ASP.NET Core MVC (.NET 10)

**Sinh viên:** Diệp Hiển Thông – 31241026737 – LHP 26C1INF50902701
**Đề bài:** "Phát triển ứng dụng Web – ASP.NET Core MVC (.NET 10) với VS Code" (41 trang), TS. Nguyễn Mạnh Tuấn

Trạng thái: **Hoàn thành** · **Chưa hoàn thành** · **Cần sinh viên hỗ trợ**

> Ghi chú về môi trường (cập nhật 29/11/2026, lần 2): Claude soạn mã nguồn và báo cáo trong một môi trường không có .NET SDK, không cài thêm được phần mềm và không truy cập được NuGet, Somee hay GitHub. Phiên làm việc cũng chưa được liên kết với máy tính của sinh viên nên Claude không điều khiển được máy để chạy lệnh hay chụp màn hình. Vì vậy **chưa có lệnh `dotnet` nào được chạy, chưa build, chưa kiểm thử, chưa triển khai và chưa có ảnh minh chứng nào**. "Hoàn thành" ở các dòng mã nguồn nghĩa là code đã được viết và rà soát thủ công, còn việc build và kiểm thử do sinh viên thực hiện.

## 1. Đối chiếu theo mục của đề

| Mục | Yêu cầu | Trạng thái | Ghi chú |
|---|---|---|---|
| — | Đọc đủ 41 trang đề bài, lập danh sách vị trí ảnh | Hoàn thành | 50 ô [Hình x.y] + 7 ảnh bắt buộc mục 14 |
| 1 | Cài VS Code, C# Dev Kit, .NET 10 SDK, SSMS; kiểm tra SDK | Cần sinh viên hỗ trợ | Hình 1.1 |
| 2 | `dotnet new mvc -o 31241026737_DiepHienThong --auth Individual -f net10.0`; `dev-certs` | Cần sinh viên hỗ trợ | Hình 2.1, 2.2 |
| 2.1 | Chạy thử trang Welcome | Cần sinh viên hỗ trợ | Hình 2.3 |
| 2.2 | Cài `dotnet-ef`, `dotnet-aspnet-codegenerator`, 4 package `10.0.*`; gỡ SQLite | Cần sinh viên hỗ trợ | Lệnh có trong báo cáo/README |
| 2.3 | `<Nullable>disable</Nullable>` | Hoàn thành | `.csproj` có sẵn Nullable disable và RootNamespace; chưa build |
| 2 | Bổ sung file của template (`.csproj`, `launchSettings.json`, `_Layout`, `_ViewImports`, `_ViewStart`, `HomeController`, Error, Privacy, `site.css`) | Hoàn thành | Thư viện front-end nạp từ CDN; chưa build |
| 2.4 | `UseSqlite` → `UseSqlServer` | Hoàn thành | `Program.cs`; Hình 2.4 chụp trên máy |
| 3.1–3.3 | Đăng ký Somee, tạo CSDL, copy connection string | Cần sinh viên hỗ trợ | Cần tài khoản Somee; Hình 3.1–3.4 (che mật khẩu) |
| 4.1 | Connection string + `TrustServerCertificate=True` | Cần sinh viên hỗ trợ | Mẫu: `appsettings.example.json`; Hình 4.1 |
| 4.2–4.3 | Xóa `Data/Migrations`; `migrations add InitialCreate`; `database update` | Cần sinh viên hỗ trợ | Migration phải do `dotnet ef` sinh; Hình 4.2, 4.3 |
| 4.4–4.5 | Đăng ký user; xem `AspNetUsers` bằng SSMS | Cần sinh viên hỗ trợ | Hình 4.4–4.7 |
| 5, 5.1 | `Movie`, `Genre`, `CheckDateGreaterThanTodayAttribute`, `GenreAttribute` | Hoàn thành | Chưa build; Hình 5.1 |
| 5.2 | 2 DbSet trong `ApplicationDbContext` | Hoàn thành | Hình 5.2 |
| 5.3 | Scaffold `MoviesController` + views | Cần sinh viên hỗ trợ | Chạy scaffold rồi đối chiếu với code tham chiếu; Hình 5.3 |
| 5.4 | Lỗi Invalid object name; migration `Movie` | Cần sinh viên hỗ trợ | Hình 5.4–5.7 |
| 5.5 | Route mặc định `Movies` | Hoàn thành | Hình 5.8 |
| 6 | Scaffold `GenresController`; tạo Genre "Viễn Tưởng" | Cần sinh viên hỗ trợ | Đã sửa `DeleteConfirmed`; Hình 6.1, 6.2 |
| 7.1 | `SaveImageAsync`, SelectList "Name", Create/Edit POST | Hoàn thành | `MoviesController.cs` |
| 7.2 | `wwwroot/images/no-image.jpg` | Hoàn thành | Ảnh mặc định đơn giản; Hình 7.1 |
| 7.3–7.7 | Create/Edit (enctype, upload, hidden PicturePath); Index ảnh và lưới | Hoàn thành | Hình 7.2–7.6 cần chạy thực tế |
| 8.1–8.3 | `HoaDon`, `ChiTietHoaDon`, DbSet, migration `HoaDon` | Cần sinh viên hỗ trợ | Model đã viết; migration chạy trên máy; Hình 8.1 |
| 8.4–8.5 | `AddSession`/`UseSession`; `SessionExtensions` | Hoàn thành | Hình 8.2, 8.3 |
| 8.6–8.12 | `AddToCart`, `RemoveFromCart`, `AddToCart.cshtml`, `Summary.cshtml`, `_LoginPartial` | Hoàn thành | Chưa kiểm thử; Hình 8.4–8.6 |
| 9.1–9.5 | `ShippingDetail`, migration `Shipping`, `Checkout.cshtml`, `EmailServiceNew` | Hoàn thành | Đã sửa lỗi MailMessage ngoài try; migration chạy trên máy |
| 9.6 | Gmail App Password | Cần sinh viên hỗ trợ | Cần Gmail bật 2FA; Hình 9.1 (che mật khẩu) |
| 9.7–9.8 | Checkout GET/POST; `CheckoutCompleted` | Hoàn thành | Chưa kiểm thử |
| 9.9 | Mua, thanh toán, kiểm tra CSDL và email | Cần sinh viên hỗ trợ | Hình 9.2–9.4 |
| 9.10 | Footer "MSSV – Họ và Tên"; trang trí | Hoàn thành | `_Layout.cshtml` có footer, menu Phim/Thể loại, link `custom.css`; chưa chạy; Hình 9.5 |
| 10–10.5 | Publish, zip, tạo website Somee, upload, chạy | Cần sinh viên hỗ trợ | Cần tài khoản Somee; Hình 10.1–10.7; ghi URL |
| 11 | Lỗi thường gặp | Hoàn thành | Bảng 2 trong báo cáo; sinh viên đánh dấu cột "Đã gặp" |
| 12 | ≥5 sản phẩm, ≥3 thể loại tự nhập; responsive | Cần sinh viên hỗ trợ | Đã chuẩn bị 4 thể loại, 5 phim, 5 poster (README 5.5, `SeedData.sql`, Bảng 3 báo cáo); chưa nhập vào CSDL; Hình 12.1–12.5 |
| 13 | Thư mục `ASP-CORE`, README, không lộ secrets | Hoàn thành | README, `.gitignore`, `appsettings.example.json` |
| 13 | Commit/push, repository Public, không xóa bài cũ | Cần sinh viên hỗ trợ | AI không truy cập được GitHub và không push; Hình 13.1 |
| 14 | Báo cáo Word đủ các phần tối thiểu | Hoàn thành | Đã xóa khung ghi chú, khung ảnh, viền code; mọi `[Cần bổ sung]` đã thay bằng nội dung thật hoặc ghi "chưa kiểm chứng" |
| 14 | Ảnh minh chứng thực tế | Chưa hoàn thành | 0/57; không chụp được (không có .NET SDK, chưa liên kết máy); `chen_anh_vao_word.py` tự chèn khi có ảnh |
| 15 | Nộp LMS: Word, URL GitHub, URL website | Cần sinh viên hỗ trợ | Đề yêu cầu tên file `BaiTap_CaNhan_ASP_CORE_LMS.docx` |

## 2. Danh sách ảnh minh chứng (lưu vào `Report/images/`)

Đánh dấu `[x]` khi đã chụp. Nhớ che mật khẩu/connection string ở các ảnh có ghi chú 🔒.

**Mục 1–2:** [ ] Hinh_1.1 · [ ] Hinh_2.1 · [ ] Hinh_2.2 · [ ] Hinh_2.3 · [ ] Hinh_2.4
**Mục 3 (Somee):** [ ] Hinh_3.1 · [ ] Hinh_3.2 · [ ] Hinh_3.3 · [ ] Hinh_3.4 🔒
**Mục 4:** [ ] Hinh_4.1 🔒 · [ ] Hinh_4.2 · [ ] Hinh_4.3 · [ ] Hinh_4.4 · [ ] Hinh_4.5 · [ ] Hinh_4.6 🔒 · [ ] Hinh_4.7
**Mục 5:** [ ] Hinh_5.1 · [ ] Hinh_5.2 · [ ] Hinh_5.3 · [ ] Hinh_5.4 · [ ] Hinh_5.5 · [ ] Hinh_5.6 · [ ] Hinh_5.7 · [ ] Hinh_5.8
**Mục 6:** [ ] Hinh_6.1 · [ ] Hinh_6.2
**Mục 7:** [ ] Hinh_7.1 · [ ] Hinh_7.2 · [ ] Hinh_7.3 · [ ] Hinh_7.4 · [ ] Hinh_7.5 · [ ] Hinh_7.6
**Mục 8:** [ ] Hinh_8.1 · [ ] Hinh_8.2 · [ ] Hinh_8.3 · [ ] Hinh_8.4 · [ ] Hinh_8.5 · [ ] Hinh_8.6
**Mục 9:** [ ] Hinh_9.1 🔒 · [ ] Hinh_9.2 · [ ] Hinh_9.3 · [ ] Hinh_9.4 · [ ] Hinh_9.5
**Mục 10:** [ ] Hinh_10.1 · [ ] Hinh_10.2 · [ ] Hinh_10.3 · [ ] Hinh_10.4 · [ ] Hinh_10.5 · [ ] Hinh_10.6 · [ ] Hinh_10.7
**Ảnh bắt buộc mục 14 (bổ sung):** [ ] Hinh_12.1 (≥5 sản phẩm) · [ ] Hinh_12.2 (trang Edit) · [ ] Hinh_12.3 (≥3 thể loại) · [ ] Hinh_12.4 (dữ liệu Movies/Genres trong SSMS) · [ ] Hinh_12.5 (giao diện điện thoại) · [ ] Hinh_13.1 (GitHub ASP-CORE + README) · [ ] Hinh_14.1 (cấu trúc dự án VS Code)

Nội dung cần chụp của từng ảnh là dòng chú thích "Hình x.y (chưa có ảnh minh chứng…): …" trong file Word.

## 3. Kiểm tra trước khi nộp

- [ ] `dotnet build` không lỗi; chạy được local
- [ ] Đã kiểm thử: thêm/sửa/xóa Genre và Movie, upload ảnh, sửa không đổi ảnh, giỏ hàng (thêm, tăng số lượng, xóa, tổng tiền), Checkout (validate, giỏ trống, lưu CSDL)
- [ ] `git status` **không** có `appsettings.json`; không có `bin/`, `obj/`, `publish/`
- [x] Đã xóa khung "Ghi chú cho sinh viên", khung ảnh nét đứt và viền đoạn code trong báo cáo
- [ ] Đã chèn đủ 57 ảnh (chạy `chen_anh_vao_word.py`)
- [x] Không còn `[Cần bổ sung: …]` trong báo cáo
- [ ] Đã sửa các chỗ ghi "chưa kiểm chứng" theo kết quả thực tế (script in ra danh sách)
- [ ] Repository Public; nộp file Word + URL GitHub (`/tree/main/ASP-CORE`) + URL Somee lên LMS
