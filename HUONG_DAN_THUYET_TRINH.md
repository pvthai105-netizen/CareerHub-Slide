# 🎯 HƯỚNG DẪN THUYẾT TRÌNH BẢO VỆ DỰ ÁN CAREERHUB (BẢN V2 - 15 SLIDES / 20 PHÚT)

Bộ slide trình chiếu công nghệ bằng **HTML/CSS/JS** chuyên sâu dành cho **Nhóm 4 - RikkeiLab**.
Thư mục: `CareerHub-Slide/` nằm **độc lập** với repo dự án `CareerHub/`.

---

## 🌟 1. CÁC NÂNG CẤP VƯỢT TRỘI Ở BẢN V2

1. **Cân Bằng & Tôn Vinh Đóng Góp Của Toàn Bộ 6 Thành Viên (Slide 01 & Slide 07 - 12):**
   - Không còn tình trạng "chỉ mỗi nhóm trưởng có phân công".
   - Ngay tại **Slide 01**, cả 6 thành viên đều có mô tả nhiệm vụ kỹ thuật tương xứng:
     - **Phạm Văn Thái (Leader):** *Xác thực Auth, RBAC, Admin & Deploy*
     - **Vũ Quang Việt:** *Quản lý tin tuyển dụng & Cronjob đóng tin*
     - **Vũ Nhất Thống:** *Hồ sơ ứng viên, DN & Dashboard phân tích*
     - **Mai Trọng Doanh:** *Thiết kế CSDL (ERD) & Dashboard thống kê*
     - **Đặng Thị Thu Cúc:** *Ứng tuyển, Quản lý đơn & Thông báo trạng thái*
     - **Nguyễn Phạm Hoàng Trung:** *Trợ lý AI Gemini, Tìm việc AI & Phân tích CV*
   - Từng mảng công việc này được chia thành các slide chuyên biệt (Slide 7 đến Slide 12) để mỗi thành viên (hoặc bạn khi đại diện trình bày) đều có đất diễn và chiều sâu kỹ thuật.

2. **Hiệu Ứng Tương Tác Lý Thuyết Chuyên Sâu (Theory Popups):**
   - Được bố trí khoa học, **chỉ xuất hiện ở những vị trí cần thiết**:
     - **Slide 01:** Nhấp vào từng thành viên trên bảng phân công để mở lý thuyết & kiến trúc module mà thành viên đó phụ trách (Thái -> Auth/RBAC, Việt -> Jobs/Scheduler, Thống -> Profiles, Doanh -> Applications, Cúc -> Notifications, Trung -> Gemini AI).
     - **Slide 06 (ERD):** Nhấp vào từng bảng trong 9 bảng bên phải để mở lý thuyết thiết kế của bảng đó; nhấp vào ảnh sơ đồ để phóng to toàn màn hình.
     - **Các slide chuyên sâu (Slide 07 – 13):** Có nút bấm tinh tế `📚 Xem Lý Thuyết ...` ngay cạnh tiêu đề để chủ động mở popup kiến trúc chuyên sâu bất cứ khi nào hội đồng hỏi vặn!
   - Thao tác này giúp bài thuyết trình vừa sạch sẽ, không bị nhảy popup ngoài ý muốn, vừa thể hiện sự chuẩn bị cực kỳ kỹ lưỡng!

3. **Mở Rộng Lên 15 Slides Chi Tiết & Tối Ưu Cho 20 Phút:**
   - Số lượng slide từ 11 được nâng lên **15 slides**, đi sâu vào từng ngóc ngách của đề tài.

---

## ⌨️ 2. PHÍM TẮT ĐIỀU KHIỂN

| Phím bấm | Chức năng | Ý nghĩa khi đứng trước hội đồng |
|---|---|---|
| **`→`**, **`Space`**, **`PageDown`** | Sang slide tiếp theo | Điều khiển bằng clicker hoặc phím |
| **`←`**, **`PageUp`** | Lùi về slide trước | Quay lại trang trước |
| **`F`** | Bật / Tắt Toàn màn hình | Ẩn thanh địa chỉ và taskbar để slide hiển thị như Native App |
| **`G`** | **Mở Grid Overview** | **Xem thu nhỏ toàn bộ 15 slides cùng lúc**, bấm nhảy ngay tới slide cần tìm trong 1 giây |
| **`T`** | Tạm dừng / Tiếp tục Timer | Quản lý đồng hồ 20 phút |
| **`Esc`** | Đóng Popup lý thuyết / Đóng Grid | Thao tác nhanh gọn |

---

## ⏱️ 3. KỊCH BẢN PHÂN BỔ 20 PHÚT (15 SLIDES)

### 📌 Khởi Động & Đặt Vấn Đề (00:00 – 03:30 ~ 3.5 phút)
- **Slide 01 · Cover:** Chào hội đồng, giới thiệu tên đề tài và **toàn bộ 6 thành viên kèm phân công chuyên môn**.
- **Slide 02 · Problem Statement:** 3 nỗi đau lớn (Sinh viên thiếu định hướng, Doanh nghiệp tốn công lọc rác, Quản trị viên đối mặt tin ảo).
- **Slide 03 · System Ecosystem:** 3 trụ cột người dùng (Sinh viên, Nhà tuyển dụng, Quản trị viên).

### 📌 Kiến Trúc & Thiết Kế CSDL (03:30 – 07:00 ~ 3.5 phút)
- **Slide 04 · Architecture & Tech Stack:** Luồng dữ liệu Client (HTML/JS) ↔ Backend (FastAPI) ↔ MySQL ↔ Cloud Render.
- **Slide 05 · Clean Layering (Interactive):** Click vào 5 tầng (`Router` → `Deps/RBAC` → `Service` → `Model` → `DB`) để show inspector code.
- **Slide 06 · Database ERD (MySQL Workbench):** Nhấp chuột vào ảnh để phóng to toàn màn hình; phân tích bảng `users` hạt nhân và 8 bảng vệ tinh.

### 📌 Chi Tiết Các Module Thành Viên (07:00 – 13:00 ~ 6 phút)
- **Slide 07 · Security & Auth (Thái):** Bcrypt hash, JWT Stateless và Route Guard 2 lớp. *(Click xem popup lý thuyết)*
- **Slide 08 · Job Lifecycle & Cronjob (Việt):** Vòng đời tin tuyển dụng, Composite Index và APScheduler tự động đóng tin quá hạn. *(Click xem popup)*
- **Slide 09 · User Profiles & Dashboard (Thống):** Mô hình hồ sơ mở rộng 1-1 và biểu đồ Chart.js trực quan hóa tỷ lệ hồ sơ. *(Click xem popup)*
- **Slide 10 · Applications & Security Review (Doanh):** Ràng buộc UniqueConstraint chống nộp trùng lặp và máy trạng thái xử lý đơn. *(Click xem popup)*
- **Slide 11 · Realtime Notifications (Cúc):** Cơ chế sinh sự kiện tự động khi có tương tác và trung tâm thông báo chuông Navbar. *(Click xem popup)*
- **Slide 12 · AI Assistant & CV Parser (Trung):** Tích hợp Google Gemini API tư vấn nghề nghiệp và bảng `cv_analyses` chấm điểm CV. *(Click xem popup)*

### 📌 Live Demo Trực Tiếp Trên Render (13:00 – 17:00 ~ 4 phút)
- **Slide 13 · UI Showcase & Live Demo:**
  - Nhấp vào nút **"MỞ LIVE DEMO TRÊN RENDER"** để mở `https://careerhub-zcbm.onrender.com/login.html`.
  - Demo nhanh 4 bước: Sinh viên nộp đơn → Xem Dashboard Chart.js → Admin khóa user → Admin duyệt tin mới.

### 📌 Đảm Bảo Chất Lượng & Kết Luận (17:00 – 20:00 ~ 3 phút)
- **Slide 14 · Quality Assurance & Fixes:** Show 33/33 test case pass 100% và bảng các bug thực tế nhóm đã giải quyết (BUG_01 đến BUG_06).
- **Slide 15 · Conclusion & Roadmap:** Đúc kết bài học về Code Review, quản lý Git Conflict và lộ trình AI Vision Scanner trong tương lai. Cảm ơn và sẵn sàng cho phần Q&A.
