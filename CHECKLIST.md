# CHECKLIST – Đối chiếu yêu cầu đề bài ASP.NET Core MVC (.NET 10)

**Sinh viên:** Diệp Hiển Thông – 31241026737 – LHP 26C1INF50902701
**Đề bài:** "Phát triển ứng dụng Web – ASP.NET Core MVC (.NET 10) với VS Code", TS. Nguyễn Mạnh Tuấn
**Cập nhật:** 30/11/2026, theo ảnh minh chứng trong báo cáo và bản publish `MovieStore_Publish.zip`

Trạng thái: ✅ Hoàn thành · ⚠️ Hoàn thành một phần · ❌ Chưa hoàn thành

## 1. Đối chiếu theo mục của đề

| Mục | Yêu cầu | Trạng thái | Minh chứng / ghi chú |
|---|---|---|---|
| 1 | Cài VS Code, C# Dev Kit, .NET 10 SDK, SSMS; kiểm tra SDK | ✅ | Hình 1.1 – SDK 10.0.404 |
| 2 | `dotnet new mvc … --auth Individual -f net10.0`; `dev-certs` | ✅ | Hình 2.1, 2.2 |
| 2.1 | Chạy thử trang Welcome | ✅ | Hình 2.3 – https://localhost:7187 |
| 2.2 | Cài `dotnet-ef`, `dotnet-aspnet-codegenerator`, package 10.0.*; gỡ SQLite | ✅ | EF Core 10.0.15, CodeGeneration.Design 10.0.3 |
| 2.3 | `<Nullable>disable</Nullable>` | ✅ | Báo cáo mục 2.3 |
| 2.4 | `UseSqlite` → `UseSqlServer` | ✅ | Hình 2.4 |
| 3 | Đăng ký Somee, tạo CSDL `PTUDW_31241026737`, connection string | ✅ | Hình 3.1–3.4 |
| 4.1 | Connection string + `TrustServerCertificate=True` | ✅ | Hình 4.1 |
| 4.2–4.3 | Xóa `Data/Migrations`; migration `InitialCreate`; `database update` | ✅ | Hình 4.2, 4.3 |
| 4.4–4.5 | Đăng ký user; xem `AspNetUsers` bằng SSMS | ✅ | Hình 4.4–4.7 |
| 5–5.2 | `Movie`, `Genre`, 2 Validation, DbSet | ✅ | Hình 5.1, 5.2 |
| 5.3 | Scaffold `MoviesController` | ✅ | Hình 5.3 |
| 5.4 | Lỗi Invalid object name; migration `Movie` | ✅ | Hình 5.4–5.7 |
| 5.5 | Route mặc định `Movies` | ✅ | Hình 5.8 |
| 6 | Scaffold `GenresController`; tạo "Viễn Tưởng" | ✅ | Hình 6.1, 6.2 |
| 7 | Upload, lưu, hiển thị ảnh; `no-image.jpg`; trang lưới | ✅ | Hình 7.1–7.6 |
| 8 | HoaDon/ChiTietHoaDon, migration `HoaDon`, Session, giỏ hàng | ✅ | Hình 8.1–8.7 |
| 9 | ShippingDetail, migration `Shipping`, Checkout, email, footer | ✅ | Hình 9.1–9.5 |
| 10–10.3 | Publish, zip, tạo website Somee, upload | ✅ | Hình 10.1–10.6 |
| 10.4 | Website chạy trên `thongdiep31241026737.somee.com` | ❌ | Bản publish ~157 MB vượt hạn mức 150 MB → triển khai lại bằng bản rút gọn (xem hướng dẫn riêng) |
| 11 | Lỗi thường gặp | ✅ | Bảng 2 trong báo cáo |
| 12 | ≥ 5 sản phẩm, ≥ 3 thể loại tự nhập; giao diện máy tính/điện thoại | ⚠️ | Mới có 1 thể loại, 1 phim; còn thiếu ảnh 12.1–12.5 |
| 13 | Thư mục `ASP-CORE`, README, không lộ secrets | ⚠️ | Thư mục đã tổ chức trên máy (Hình 2.3); chưa có trên GitHub (commit mới nhất 25/11/2026) |
| 13 | Repository Public, không xóa bài cũ | ✅ | Repository đang Public, bài cũ còn nguyên |
| 14 | Báo cáo Word đủ các phần tối thiểu | ✅ | Đã chuẩn hóa định dạng và nội dung |
| 14 | Ảnh bắt buộc: website trên hosting, repository GitHub | ❌ | Chụp sau khi triển khai và push |
| 15 | Nộp LMS: Word, URL GitHub, URL website | ❌ | Nộp sau khi hoàn tất các mục trên |

## 2. Ảnh minh chứng

**Đã có trong báo cáo (50 ảnh):** Hình 1.1; 2.1–2.4; 3.1–3.4; 4.1–4.7; 5.1–5.8; 6.1–6.2; 7.1–7.6; 8.1–8.7; 9.1–9.5; 10.1–10.6.

**Còn thiếu:**
- [ ] Hình 10.7 – website chạy trên somee.com, thấy thanh địa chỉ và danh sách phim
- [ ] Hình 12.1 – danh sách ≥ 5 sản phẩm
- [ ] Hình 12.2 – trang chỉnh sửa sản phẩm
- [ ] Hình 12.3 – danh sách ≥ 3 thể loại
- [ ] Hình 12.4 – dữ liệu bảng Movies và Genres trong SSMS
- [ ] Hình 12.5 – giao diện trên điện thoại
- [ ] Hình 13.1 – repository GitHub với thư mục ASP-CORE và README
- [ ] (Khuyến nghị) Hình 14.1 – VS Code mở rộng Models/Controllers/Views

## 3. Kiểm tra trước khi nộp

- [x] `dotnet build` thành công; chạy được local
- [x] Đã kiểm thử: thêm thể loại, thêm phim có ảnh, giỏ hàng (thêm, tăng số lượng, tổng tiền), Checkout, email
- [x] Báo cáo không còn ghi chú nháp; ảnh App Password đã được che
- [ ] Thu hồi Gmail App Password cũ (từng hiện một phần trong ảnh Hình 9.1 bản trước) và tạo App Password mới
- [ ] Nhập đủ dữ liệu, chụp ảnh mục 12 và bổ sung vào báo cáo
- [ ] Triển khai lại trên Somee, chụp Hình 10.7, cập nhật mục 10.4, 14.2, 14.3 và Bảng 5
- [ ] `git status` **không** có `appsettings.json`, `bin/`, `obj/`, `publish/`, `*.zip`
- [ ] Push thư mục `ASP-CORE`, chụp Hình 13.1
- [ ] Nộp file Word + URL GitHub (`/tree/main/ASP-CORE`) + URL Somee lên LMS
