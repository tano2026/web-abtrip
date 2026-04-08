# Hướng dẫn Vận hành & Phát triển Hệ sinh thái ABTRIP 4.0

Chào mừng anh đã sở hữu hệ thống ABTRIP Web tối ưu. Tài liệu này hướng dẫn anh cách vận hành trang web để đạt được hiệu quả kinh doanh cao nhất.

## 🚀 1. Luồng Chuyển đổi Khách hàng (Conversion)

Mọi trang Landing Page đều được thiết kế để dẫn khách về **Zalo OA: 0868 320 320**.
- **Visa:** Khách xem quy trình -> Bấm Zalo nhận bảng giá.
- **Tours:** Khách xem lịch trình chi tiết -> Bấm Zalo đặt chỗ 0 đồng.
- **eSIM:** Khách xem bảng giá -> Bấm Zalo nhận mã QR.

> [!TIP]
> Luôn phản hồi khách trong vòng 5 phút để giữ nóng tậm trạng muốn đi du lịch của khách.

## ✍️ 2. Phát triển Nội dung (Content Development)

### Cách thêm bài viết Blog mới:
1. Tạo file `.json` mới trong thư mục `src/data/blog/`.
2. Sử dụng định dạng:
```json
{
  "title": "Tên bài viết chuẩn SEO",
  "slug": "ten-bai-viet-khong-dau",
  "excerpt": "Đoạn mô tả ngắn thu hút...",
  "category": "Visa/Vé máy bay/eSIM",
  "author": "Vân Anh",
  "date": "2026-04-06",
  "image": "Link ảnh từ Unsplash",
  "content": "Nội dung bài viết sử dụng thẻ HTML (h2, p, ul, li...)"
}
```

### Cách cập nhật Tour du lịch:
- Các tour hiện tại đang được quản lý trực tiếp trong code tại `src/pages/ToursPage.tsx`.
- Để thay đổi Tour, anh chỉ cần sửa mảng `tours` trong file đó.

## 🤖 3. Sử dụng Trợ lý AI (Antigravity) để vận hành
Anh có thể yêu cầu tôi thực hiện các "Skill" đã cài đặt:
- **"Viết cho tôi bài Blog về Top 5 điểm đến Thụy Sĩ mùa hè"**: Tôi sẽ tự nghiên cứu, viết bài và tạo file JSON cho anh.
- **"Tạo cho tôi một Tour du lịch Nhật Bản 6 ngày giá 35tr"**: Tôi sẽ tự thiết kế lịch trình và cập nhật vào web.

## 📈 4. Quản trị & Deployment
- **Xem thử:** `npm run dev`
- **Xây dựng bản thật:** `npm run build`
- **Deploy:** Đẩy thư mục `dist` lên hosting của anh (Vercel, Netlify, hoặc Hostinger).

> [!IMPORTANT]
> Cần định kỳ kiểm tra link Bộ Công Thương dưới Footer để đảm bảo tính pháp lý khi website đi vào hoạt động chính thức.
