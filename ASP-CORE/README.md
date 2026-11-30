# ASP-CORE - Website bán phim bằng ASP.NET Core MVC

**Sinh viên:** Diệp Hiển Thông
**MSSV:** 31241026737
**LHP:** 26C1INF50902701
**Giảng viên:** TS. Nguyễn Mạnh Tuấn
**Trường:** Đại học Kinh tế TP.HCM (UEH)

## 1. Giới thiệu

Website cửa hàng phim được phát triển bằng ASP.NET Core MVC (.NET 10), hỗ trợ quản lý sản phẩm, thể loại, tài khoản, giỏ hàng và đặt hàng trực tuyến.

## 2. Công nghệ sử dụng

- ASP.NET Core MVC (.NET 10)
- C#
- Entity Framework Core
- Microsoft SQL Server
- ASP.NET Core Identity
- Razor Views
- Bootstrap 5
- HTML5, CSS3
- Session
- Gmail SMTP
- Visual Studio Code
- SQL Server Management Studio
- Somee Hosting
- Git và GitHub

## 3. Chức năng website

- Đăng ký, đăng nhập và xác nhận tài khoản.
- Quản lý danh sách phim và thể loại.
- Thêm, sửa, xóa và xem chi tiết sản phẩm.
- Upload và hiển thị hình ảnh sản phẩm.
- Kiểm tra dữ liệu nhập.
- Thêm sản phẩm vào giỏ hàng.
- Quản lý số lượng và tổng tiền.
- Nhập thông tin giao hàng.
- Lưu đơn hàng vào SQL Server.
- Gửi email xác nhận đơn hàng.
- Hiển thị giao diện responsive.

## 4. Dữ liệu sản phẩm

Website đã được bổ sung 5 sản phẩm phim:

| Tên phim | Thể loại |
|---|---|
| Hành Tinh Xanh Thẳm | Viễn Tưởng |
| Chú Mèo Phi Hành Gia | Hoạt Hình |
| Cơn Lốc Đường Phố | Hành Động |
| Mật Mã Sao Hỏa | Phiêu Lưu |
| Mùa Hoa Cải Vàng | Tình Cảm |

Dữ liệu phim và thể loại được lưu trong SQL Server trên Somee.

## 5. Cấu trúc dự án

- SourceCode/: Mã nguồn ASP.NET Core MVC.
- Controllers/: Xử lý các yêu cầu và nghiệp vụ.
- Models/: Các lớp dữ liệu.
- Views/: Giao diện website.
- Data/: Cấu hình cơ sở dữ liệu và Entity Framework.
- Extension/: Các chức năng hỗ trợ Session và Email.
- Validation/: Kiểm tra dữ liệu.
- wwwroot/: CSS, JavaScript và hình ảnh.
- README.md: Tài liệu giới thiệu dự án.
- AI_USAGE.md: Ghi nhận quá trình sử dụng AI.
- CHECKLIST.md: Đối chiếu yêu cầu bài tập.

## 6. Hướng dẫn chạy

Yêu cầu cài đặt .NET 10 SDK và cấu hình SQL Server phù hợp.

Mở Terminal tại thư mục dự án và chạy:

    dotnet restore
    dotnet build
    dotnet run --launch-profile https

Thông tin kết nối cơ sở dữ liệu và tài khoản email cần được cấu hình riêng, không công khai mật khẩu trên GitHub.

## 7. Kết quả thực hiện

- Đã build và chạy ứng dụng trên localhost.
- Đã kết nối cơ sở dữ liệu SQL Server trên Somee.
- Đã kiểm thử đăng ký, đăng nhập và quản lý sản phẩm.
- Đã kiểm thử giỏ hàng và đặt hàng.
- Đã kiểm thử gửi email xác nhận trên localhost.
- Đã nhập đủ 5 phim và ít nhất 3 thể loại.
- Đã triển khai website lên Somee.
- Đã đưa mã nguồn lên GitHub.

## 8. Đường dẫn dự án

- Repository: https://github.com/thongdiep0303/ecommerce-ui-improvement
- Mã nguồn: https://github.com/thongdiep0303/ecommerce-ui-improvement/tree/main/ASP-CORE
- Website: http://thongdiep31241026737.somee.com/

## 9. Ghi nhận hỗ trợ

Tham khảo AI trong quá trình tìm hiểu kỹ thuật, rà soát mã nguồn, kiểm tra chức năng, xử lý lỗi và triển khai ứng dụng.

Chi tiết được trình bày trong AI_USAGE.md.

Các bài tập HTML/CSS trước đó được giữ nguyên trong repository.
