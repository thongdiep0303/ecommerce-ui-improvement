# ASP-CORE – Website bán phim bằng ASP.NET Core MVC (.NET 10)

**Sinh viên:** Diệp Hiển Thông – **MSSV:** 31241026737
**Môn học:** Phát triển ứng dụng thương mại điện tử (INF509027) – **LHP:** 26C1INF50902701
**Giảng viên hướng dẫn:** TS. Nguyễn Mạnh Tuấn – Đại học Kinh tế TP.HCM (UEH)

> Thư mục này là bài tập cá nhân ASP.NET Core MVC, nằm trong repository [ecommerce-ui-improvement](https://github.com/thongdiep0303/ecommerce-ui-improvement).
> Các bài tập trước (HTML/CSS, Advance Front-end) và website GitHub Pages **không bị thay đổi**.
> GitHub Pages chỉ phục vụ trang tĩnh, không chạy được ASP.NET Core. Website này được triển khai trên Somee.

## 1. Mục tiêu website

Xây dựng một cửa hàng trực tuyến bán phim theo hướng dẫn "Phát triển ứng dụng Web – ASP.NET Core MVC (.NET 10) với VS Code". Website có quản lý sản phẩm và thể loại, upload hình ảnh, giỏ hàng lưu trong Session, đặt hàng (Checkout), lưu đơn hàng vào SQL Server trên Somee và gửi email xác nhận qua Gmail SMTP.

## 2. Công nghệ

| Thành phần | Phiên bản / công cụ |
|---|---|
| Framework | ASP.NET Core MVC trên **.NET 10 (LTS)** – `-f net10.0` |
| Xác thực | ASP.NET Core Identity (`--auth Individual`) |
| ORM | Entity Framework Core 10 (`Microsoft.EntityFrameworkCore.SqlServer 10.0.*`) |
| CSDL | Microsoft SQL Server trên **somee.com** |
| Session | `Microsoft.AspNetCore.Session` + `Newtonsoft.Json` (`Microsoft.AspNetCore.Mvc.NewtonsoftJson 10.0.*`) |
| Email | `System.Net.Mail.SmtpClient` + Gmail App Password |
| Giao diện | Razor Views, Bootstrap 5 (có sẵn trong template) |
| Công cụ | Visual Studio Code + C# Dev Kit, `dotnet-ef 10.0.*`, `dotnet-aspnet-codegenerator 10.0.*`, SSMS / extension mssql |
| Hosting | Somee Free .NET Hosting |

## 3. Chức năng

- Đăng ký, đăng nhập, xác nhận tài khoản (Identity).
- Quản lý **Thể loại** (`/Genres`): thêm, xem, sửa, xóa.
- Quản lý **Phim / sản phẩm** (`/Movies`): thêm, xem, sửa, xóa; kiểm tra dữ liệu (tiêu đề 3–200 ký tự, ngày phát hành phải ở tương lai, thể loại phải tồn tại, giá ≥ 5.000, xếp hạng 1–5).
- **Upload hình ảnh** vào `wwwroot/images`, lưu đường dẫn trong CSDL. Nếu không upload thì dùng `no-image.jpg`. Khi sửa mà không chọn ảnh mới thì giữ ảnh cũ.
- Trang chủ dạng lưới (route mặc định `Movies/Index`), có nút **Mua**.
- **Giỏ hàng** lưu trong Session: thêm, tăng số lượng, xóa, tính tổng tiền. Thanh menu luôn hiện "Giỏ hàng của bạn: n sản phẩm, …".
- **Checkout**: nhập và kiểm tra thông tin giao hàng; lưu `HoaDons`, `ChiTietHoaDons`, `ShippingDetails`; gửi email; hiện trang "Thanks!".

## 4. Cấu trúc thư mục

```
ASP-CORE/
├── README.md                       ← file này
├── CHECKLIST.md                    ← đối chiếu yêu cầu đề bài và trạng thái
├── AI_USAGE.md                     ← ghi nhận việc sử dụng AI
├── .gitignore
├── SourceCode/
│   └── 31241026737_DiepHienThong/
│       ├── 31241026737_DiepHienThong.csproj   net10.0, Nullable disable, RootNamespace, 7 package 10.0.*
│       ├── Properties/launchSettings.json      profile http (5080) và https (7080)
│       ├── Controllers/            MoviesController.cs, GenresController.cs, HomeController.cs
│       ├── Data/                   ApplicationDbContext.cs (Migrations/ do dotnet ef sinh trên máy)
│       ├── Extension/              SessionExtensions.cs, EmailServiceNew.cs
│       ├── Models/                 Movie, Genre, HoaDon, ChiTietHoaDon, ShippingDetail, ErrorViewModel
│       ├── Validation/             CheckDateGreaterThanTodayAttribute.cs, GenreAttribute.cs
│       ├── Views/Movies/           Index, Create, Edit, Details, Delete, AddToCart, Summary, Checkout, CheckoutCompleted
│       ├── Views/Genres/           Index, Create, Edit, Details, Delete
│       ├── Views/Home/             Index, Privacy
│       ├── Views/Shared/           _Layout (footer MSSV – Họ tên), _LoginPartial (giỏ hàng), _ValidationScriptsPartial, Error
│       ├── wwwroot/images/         no-image.jpg, posters/ (5 ảnh poster minh họa tự tạo)
│       ├── wwwroot/css/            site.css, custom.css
│       ├── SeedData.sql            dữ liệu mẫu tùy chọn: 4 thể loại, 5 phim
│       ├── appsettings.example.json  ← mẫu cấu hình, KHÔNG chứa mật khẩu
│       └── Program.cs
└── Report/
    ├── BaiTap_CaNhan_ASP_CORE_LMS.docx
    ├── chen_anh_vao_word.py        ← tự chèn ảnh Hinh_x.y.png vào đúng vị trí trong Word
    └── images/                     ← ảnh minh chứng Hinh_1.1.png, Hinh_2.1.png, …
```

## 5. Cài đặt và chạy lại dự án

> **Trạng thái hiện tại của `SourceCode/`:** thư mục này là một dự án ASP.NET Core MVC .NET 10 đầy đủ file (có `.csproj`, `launchSettings.json`, `_Layout.cshtml`, `HomeController`, `_ViewImports`, `_ViewStart`…). Thư viện Bootstrap, jQuery và jQuery Validation được nạp từ CDN jsDelivr nên không cần thư mục `wwwroot/lib`. Dự án **chưa được build và chạy thử** vì môi trường soạn thảo không có .NET SDK. Thư mục `Migrations/` chưa có và phải do `dotnet ef` sinh trên máy (mục 5.3).
>
> Để chụp đủ ảnh theo đề, sinh viên vẫn nên tự làm từng bước `dotnet new`, scaffold… và dùng mã ở đây để đối chiếu hoặc chép đè. Sau khi chạy thành công, có thể thay thư mục này bằng dự án thật (không kèm `bin/`, `obj/`, `appsettings.json`).

### 5.1 Yêu cầu
- .NET 10 SDK (`dotnet --list-sdks` phải có `10.0.xxx`). Nếu máy có cả SDK 11, chạy trong thư mục làm bài:
  `dotnet new globaljson --sdk-version 10.0.100 --roll-forward latestFeature`
- VS Code + C# Dev Kit; SSMS hoặc extension mssql.
- Công cụ EF và scaffold (luôn ghim `10.0.*`, nếu không sẽ gặp lỗi NU1202):
  ```bash
  dotnet tool install --global dotnet-ef --version 10.0.*
  dotnet tool install --global dotnet-aspnet-codegenerator --version 10.0.*
  ```

### 5.2 Cấu hình cơ sở dữ liệu
1. Tạo database trên Somee (Managed products → MS SQL → Databases → CREATE).
2. Copy `appsettings.example.json` thành `appsettings.json` trong thư mục dự án.
3. Thay `<DB>`, `<LOGIN>`, `<MATKHAU>` bằng thông tin trên trang Connection details của Somee. **Giữ** `TrustServerCertificate=True` ở cuối chuỗi.
4. (Tùy chọn) điền `Email:Address` và `Email:AppPassword` (App Password 16 ký tự của Gmail) để gửi email xác nhận đơn hàng.

> `appsettings.json` đã nằm trong `.gitignore`. Không commit file này. Nếu lỡ làm lộ mật khẩu, hãy đổi mật khẩu login trên Somee và tạo lại App Password.

### 5.3 Khôi phục package và tạo bảng
```bash
cd SourceCode/31241026737_DiepHienThong
dotnet restore
# Nếu dùng nguyên thư mục này (chưa có Migrations/):
dotnet ef migrations add InitialCreate
dotnet ef database update
dotnet run --launch-profile https
```
Mở địa chỉ ở dòng `Now listening on: https://localhost:xxxx`.

### 5.4 Publish lên Somee
```bash
dotnet publish -c Release -o ./publish
```
Nén **nội dung bên trong** thư mục `publish` thành `publish.zip` (file `web.config` nằm ở gốc file zip). Sau đó vào Somee → Websites → File manager: xóa `default.asp`, chọn `publish.zip`, tick *Overwrite existing files* và bấm *Upload and Unzip archives*.
Nếu gặp lỗi HTTP 500.31/500.32 (server chưa có runtime .NET 10), thử publish dạng self-contained:
`dotnet publish -c Release -r win-x64 --self-contained true -o ./publish`.

### 5.5 Dữ liệu mẫu (≥5 phim, ≥3 thể loại)
Nhập qua giao diện web (`/Genres/Create`, rồi `/Movies/Create`). Ảnh poster nằm sẵn trong `wwwroot/images/posters/` (ảnh minh họa tự tạo, không phải poster phim thật). Ngày phát hành phải ở tương lai.

| Tên phim | Thể loại | Giá | Xếp hạng | Ngày phát hành | Ảnh |
|---|---|---|---|---|---|
| Hành Tinh Xanh Thẳm | Viễn Tưởng | 85000 | 4.5 | 2027-03-15 | hanh-tinh-xanh-tham.jpg |
| Mật Mã Sao Hỏa | Viễn Tưởng | 79000 | 4 | 2027-05-20 | mat-ma-sao-hoa.jpg |
| Cơn Lốc Đường Phố | Hành Động | 95000 | 4 | 2027-02-10 | con-loc-duong-pho.jpg |
| Chú Mèo Phi Hành Gia | Hoạt Hình | 65000 | 5 | 2027-06-01 | chu-meo-phi-hanh-gia.jpg |
| Mùa Hoa Cải Vàng | Tình Cảm | 70000 | 4.5 | 2027-01-25 | mua-hoa-cai-vang.jpg |

Tóm tắt từng phim có trong `SeedData.sql`. Nếu cần nạp nhanh, mở `SeedData.sql` trong SSMS (đã kết nối CSDL Somee) và bấm Execute. Ô "Thể loại" (chuỗi) nhập **ID** của thể loại tương ứng.

### 5.6 Chèn ảnh minh chứng vào báo cáo
Lưu ảnh vào `Report/images/` với tên `Hinh_1.1.png`, `Hinh_2.1.png`… rồi chạy:
```bash
pip install python-docx pillow
cd Report
python chen_anh_vao_word.py BaiTap_CaNhan_ASP_CORE_LMS.docx images
```
Script chèn ảnh lên trên dòng chú thích tương ứng, đổi dòng đó thành chú thích chuẩn và in danh sách các chỗ còn ghi "chưa kiểm chứng" để sửa theo kết quả thực tế. Kết quả lưu ở `BaiTap_CaNhan_ASP_CORE_LMS_co_anh.docx`; đổi lại tên gốc trước khi nộp.

## 6. Lưu ý kỹ thuật

- **Namespace:** tên project `31241026737_DiepHienThong` bắt đầu bằng chữ số, không hợp lệ làm namespace C#. Vì vậy template sinh namespace `_31241026737_DiepHienThong` (có dấu `_` ở đầu). Mọi chỗ đề bài ghi `MSSV_HoVaTen` trong code (namespace, `using`, `@model`) đều dùng `_31241026737_DiepHienThong`. Nên thêm vào `.csproj`:
  ```xml
  <RootNamespace>_31241026737_DiepHienThong</RootNamespace>
  ```
  để `dotnet aspnet-codegenerator` sinh controller và view với namespace hợp lệ. File `.csproj` trong `SourceCode/` đã có sẵn dòng này.
- `.csproj` phải có `<Nullable>disable</Nullable>` (mục 2.3).
- `CheckDateGreaterThanToday` yêu cầu ngày phát hành ≥ thời điểm hiện tại. Phim có ngày phát hành đã qua sẽ không lưu được khi sửa, nên cần cập nhật ngày mới.
- Ô "Thể loại" (chuỗi) nhận **ID** của một Genre có sẵn, ví dụ `1`. Dropdown `GenreID` chọn thể loại hiển thị.

## 7. Sửa đổi so với code mẫu trong đề

| Vị trí | Vấn đề | Cách sửa |
|---|---|---|
| `Extension/EmailServiceNew.cs` | `MailMessage`/`MailAddress` được tạo ngoài `try`. Khi chưa cấu hình mục `Email`, `_from = null` ném `ArgumentNullException`, Checkout lỗi 500 dù đơn đã lưu | Đưa phần tạo `MailMessage` vào trong `try`. Gửi lỗi thì trả `false`, trang Thanks vẫn hiện |
| `Controllers/GenresController.cs` – `DeleteConfirmed` | Xóa thể loại đang có phim gây lỗi khóa ngoại (EF mặc định `ClientSetNull` nhưng không nạp các Movie liên quan) | Dùng `Include(g => g.Movies)` để EF đặt `GenreID = null` trước khi xóa |
| `Views/Movies/Index.cshtml` | Trang lưới ở mục 7.7 làm mất các link Create/Edit/Delete của scaffold | Thêm nút "Thêm phim mới", "Quản lý thể loại", "Chi tiết / Sửa / Xóa"; dùng `col-12 col-sm-6 col-md-4` để hiển thị tốt trên điện thoại |

## 8. Trạng thái kiểm thử

Xem [CHECKLIST.md](CHECKLIST.md). Mã nguồn trong thư mục này được soạn với sự hỗ trợ của AI (xem [AI_USAGE.md](AI_USAGE.md)) và **phải được build, chạy và kiểm thử trên máy của sinh viên** trước khi nộp.

## 9. Liên kết

- Repository: [https://github.com/thongdiep0303/ecommerce-ui-improvement](https://github.com/thongdiep0303/ecommerce-ui-improvement) (thư mục `ASP-CORE/`)
- Website trên Somee: [http://thongdiep31241026737.somee.com/](http://thongdiep31241026737.somee.com/)
