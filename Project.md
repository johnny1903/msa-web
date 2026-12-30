# Project.md — Website Hồ sơ năng lực MSA

## 1. Giới thiệu dự án
- **Đơn vị:** Công ty TNHH Dịch vụ An toàn và Môi trường MSA (*MSA Safety & Environment Services Co., Ltd*)
- **Slogan:** *Đối tác tin cậy của bạn — Your Loyal Partner*
- **Mục tiêu:** Website giới thiệu năng lực, quảng bá dịch vụ HSEQ & ESG, kèm trang chia sẻ kiến thức HSE miễn phí.
- **Nguồn thiết kế gốc:** Canva [Ho so nang luc MSA](https://www.canva.com/d/ShpE5A1SOB-e3_7) (`DAHR333Icr4`, 11 trang).
- **Dự án Stitch Design:** [MSA Safety & Environment Website](https://stitch.google.com/projects/15033716386739216752) (`DESIGN.md` + `MSAHomepage.html`).
- **Thông tin pháp lý chính xác:**
  - Địa chỉ: KDC Vinaconex - TDP Ấm Diện, Phường Phổ Yên, Thái Nguyên, Việt Nam
  - Mã số thuế: `4601672268`
  - Giám đốc: Đào Lộc Nhung
  - Hotline / Zalo: `0838 631 366` (`https://zalo.me/0838631366`)
  - Email: `cskh.msavn@gmail.com`

## 2. Quyết định đã chốt
- **Ngôn ngữ:** Song ngữ **Việt – Anh** (`VI` / `EN`), có nút chuyển đổi lưu trong `localStorage`.
- **Công nghệ:** **Phương án A — HTML + Tailwind CSS (CDN) + JS thuần**, siêu nhẹ, chạy trực tiếp trên máy (`http://localhost:8080`) trước khi đưa lên host và nối tên miền.
- **Liên hệ:** Mở trực tiếp **Email (`mailto:`) / Zalo (`https://zalo.me/0838631366`) / Gọi điện (`tel:0838631366`)**.
- **Nhận diện thị giác:** Xanh lá đậm `#116B36`, xanh hover `#0C4F28`, vàng nhấn an toàn `#F2C94C`, nền trắng `#FFFFFF` / `#F5F8F6`, font `Be Vietnam Pro`, mảng cắt chéo 45°, huy hiệu tiêu đề xanh lá.
- **Quy tắc trang Kiến thức HSE:**
  - **Bài viết mới nhất luôn đặt lên đầu** danh sách trong `window.MSA_ARTICLES` (`assets/js/articles.js`).
  - **Khi mở bài viết mới luôn cuộn về đầu tiêu đề** (`scrollTop = 0`), không giữ vị trí cuộn của bài đọc trước.
- **Quy tắc tạo & tối ưu ảnh web:**
  - **Thứ tự ưu tiên agent tạo ảnh:** `Nano Banana (image-generator)` > `Gemini Web Browser` (nếu từ Gemini Web phải cắt bỏ watermark góc dưới phải).
  - **Luôn nén ảnh trước khi đưa lên web** (ví dụ JPEG `quality=80`, `progressive`, cạnh rộng tối đa ~`1400px`) để giảm dung lượng, tải nhanh nhưng vẫn đảm bảo đủ nét.

## 3. Việc đã làm / File đã tạo
- [x] Kết nối Canva đọc đủ 11 trang `"Ho so nang luc MSA"` và xuất PNG độ phân giải cao.
- [x] Kết nối Stitch Design, lưu `DESIGN.md` và dựng màn hình trang chủ trên Stitch canvas.
- [x] Cắt & làm sạch **20 hình ảnh gốc** từ Canva vào `assets/images/` (logo MSA, ảnh công nghiệp, ảnh Giám đốc, 6 chân dung đội ngũ, 7 logo đối tác, ảnh LOTO, ảnh Safety First, ảnh phát triển bền vững).
- [x] Dựng hoàn chỉnh mã nguồn web:
  - `index.html` — Trang chủ đủ 7 khu vực theo hồ sơ năng lực Canva + nút gọi/Zalo/Email nổi.
  - `kien-thuc.html` — Trang Chia sẻ kiến thức HSE miễn phí (lọc chủ đề, ô tìm kiếm, cửa sổ đọc bài chi tiết).
  - `assets/css/style.css` — Hệ màu MSA, mảng cắt chéo 45°, huy hiệu tiêu đề, hiệu ứng cuộn.
  - `assets/js/i18n.js` — Dữ liệu song ngữ Việt – Anh đầy đủ (dịch vụ, đội ngũ, đối tác, liên hệ).
  - `assets/js/articles.js` — Kho 6 bài viết HSE mẫu song ngữ (dễ thêm/sửa).
  - `assets/js/main.js` — Chuyển ngôn ngữ VI/EN, menu điện thoại, lọc/tìm kiếm bài viết, mở cửa sổ đọc bài.
- [x] Chạy server local kiểm thử tại `http://localhost:8080`.

## 4. Việc đang / chưa làm
- [x] Bỏ nhãn `"Hồ sơ năng lực 2026"`, thay nút ngôn ngữ bằng **2 lá cờ SVG** (VN & UK).
- [x] Dựng lại **21 bài viết thật + 56 ảnh thật** từ `resource/HSEinfo_Backup_2026-12-29.zip` vào `assets/js/articles.js` & `assets/images/hse/`.
- [x] Áp dụng rà soát `/frontend-design` & kiểm thử sạch lỗi trên **Desktop (1440px), Tablet (768px), Mobile (390px)**.
- [x] Fix lỗi hở khoảng trắng ảnh bên phải trên màn hình rộng (1920px+) cho cả **Hero** và **Giới thiệu** (để ảnh tràn sát mép phải `right-0`), kèm `object-[70%_center]` thấy rõ kỹ sư.
- [x] Fix dòng tên công ty ở mục Liên hệ nằm gọn trên **1 dòng** (`CÔNG TY TNHH DỊCH VỤ AN TOÀN VÀ MÔI TRƯỜNG MSA`).
- [x] Thay ảnh khóa LOTO bằng ảnh hợp tác thành công (`assets/images/contact-partnership.jpg`) tạo bằng Nano Banana.
- [x] Bổ sung **3 bài viết mới không trùng** từ `resource/hsetopic.md` (#3 Làm việc trên cao, #15 Căng thẳng công việc, #20 Thiết bị chịu áp lực) kèm **6 ảnh minh họa** tạo bằng Nano Banana — nâng tổng lên **24 bài viết**.
- [x] Khởi tạo Git local (`main`), tạo `.gitignore` loại bỏ `resource/` và commit sẵn **86 file** sạch (`50184f8`). *(Cần commit thêm bản cập nhật mới trước khi push).*
- [ ] Push code lên repo `https://github.com/johnny1903/msa-web` và bật **GitHub Pages** (`gh` CLI tải tự động bị mạng chặn kiểm tra chứng chỉ `CRYPT_E_REVOCATION_OFFLINE`).
- [x] Tạo `walkthrough.md` báo cáo hoàn tất.
- [ ] *(Tương lai)* Anh Ý thay/thêm bài viết thực tế trong `assets/js/articles.js`; bổ sung tiếng Hàn/Trung từ file Canva `KO VI` & `CN VI` khi cần; đưa lên GitHub Pages hoặc Firebase Hosting và nối tên miền.

## 5. Bài học rút ra (`lesson-learn`)
- File Canva gốc trang 1 có lỗi chính tả `"YOUR LOYAL PARNER"` — đã sửa thành `"YOUR LOYAL PARTNER"` trên web.
- Khi cắt ảnh từ file PDF/PNG Canva có chữ chồng lên nhau, luôn kiểm tra bằng mắt từng ảnh đã cắt (`contact-loto.png`, `hero-industrial.png`, `vision-teamwork.png`) và xử lý sạch góc thừa để web không bị dính mảnh chữ cũ.
- Tách dữ liệu bài viết HSE ra `assets/js/articles.js` giúp việc thêm/sửa bài không đụng vào HTML và rất dễ nâng cấp sang Astro nếu kho bài vượt 100 bài.
