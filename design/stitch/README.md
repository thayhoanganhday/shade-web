# Thiết kế UI Stitch — Website SHADE (Bóng)

- **Stitch Project ID:** `12777077378604706385`
- **Design System ID:** `assets/e957a4b4c3a34cc3bd53c7f99080ad25`
- **Font:** `Be Vietnam Pro` (Google Fonts, có trong cả 10 file HTML)
- **Kiểm tra:** 10 PNG + 10 HTML đầy đủ, 0 kết quả `lorem`.

## Danh sách 10 màn hình

| # | Màn hình | Thiết bị | File PNG | File HTML | Stitch Screen ID |
|---|---|---|---|---|---|
| 1 | Trang chủ | Desktop | `01-trang-chu-desktop.png` | `01-trang-chu-desktop.html` | `8ed6358b6af841c1b1152635162ed0b5` |
| 2 | Trang chủ | Mobile 360px | `01-trang-chu-mobile.png` | `01-trang-chu-mobile.html` | `755b554cbce7442a8136796fb33db53c` |
| 3 | Trò chơi — Bắt đầu | Desktop | `02-tro-choi-bat-dau-desktop.png` | `02-tro-choi-bat-dau-desktop.html` | `320fe111f82b4bbfa5eb36094b9b2cf2` |
| 4 | Trò chơi — Bắt đầu | Mobile 360px | `02-tro-choi-bat-dau-mobile.png` | `02-tro-choi-bat-dau-mobile.html` | `825c5109968a4c28b7ab36188f3eabac` |
| 5 | Trò chơi — Câu hỏi đã chọn đáp án | Desktop | `03-tro-choi-cau-hoi-desktop.png` | `03-tro-choi-cau-hoi-desktop.html` | `d50dd1a914354d4689a3e0e9e33e6318` |
| 6 | Trò chơi — Câu hỏi đã chọn đáp án | Mobile 360px | `03-tro-choi-cau-hoi-mobile.png` | `03-tro-choi-cau-hoi-mobile.html` | `f2c23c4b5ccd4598a727383c7cc5aa6d` |
| 7 | Trò chơi — Kết quả | Desktop | `04-tro-choi-ket-qua-desktop.png` | `04-tro-choi-ket-qua-desktop.html` | `4aed5b57c9404db6806ba2d18517ca76` |
| 8 | Trò chơi — Kết quả | Mobile 360px | `04-tro-choi-ket-qua-mobile.png` | `04-tro-choi-ket-qua-mobile.html` | `307ad017fc594537950ff1fde59e3f0f` |
| 9 | Về chúng tôi | Desktop | `05-ve-chung-toi-desktop.png` | `05-ve-chung-toi-desktop.html` | `9a04c1f2bfc24bc8ae83e2ff6c129db2` |
| 10 | Về chúng tôi | Mobile 360px | `05-ve-chung-toi-mobile.png` | `05-ve-chung-toi-mobile.html` | `ca03fd6893294c6a99be0dc59f1799d6` |

## Ghi chú các điểm lệch so với spec (sẽ chuẩn hoá khi dựng code React)

Theo nguyên tắc của plan: **Stitch quyết về bố cục và hình thức; spec quyết về hành vi và nội dung**. Một số chi tiết Stitch tự thêm trong mockup sẽ được lược bỏ/chuẩn hoá ở Task 2–9:

1. **Thanh điều hướng (NavBar):** Một số màn desktop/mobile có thêm pill bộ đếm góc phải (`120 Lá` / `120`) và icon tài khoản. Khi code v1 sẽ bỏ icon tài khoản (không có đăng nhập) và giữ bộ đếm lá/xu tách riêng ở vùng nội dung theo spec.
2. **Trang chủ:**
   - Bản mobile bị cắt chữ tên thẻ (`Chậu đất n...`, `Chậu gốm x...`) và nút `Chơi ngay` bị lặp 2 icon tay cầm; khi code sẽ hiển thị tên đầy đủ và 1 icon.
   - Nhãn nút món đã mua trên desktop ghi `Trang bị`, trên mobile ghi `Đã trang bị`; khi code thống nhất nhãn theo Task 8 (`Trang bị` / `Bỏ ra`).
   - Thẻ banner phụ "Hành trình 10.000 bóng râm" ở cuối trang là phần trang trí Stitch tự thêm, không có trong spec v1.
3. **Trò chơi (3 trạng thái):**
   - Màn bắt đầu & Kết quả có một số chip trang trí Stitch tự thêm ("Chuỗi thử thách xanh: 3 ngày liên tiếp", "Lượt chơi tự do hôm nay: 2/3", "Campus rank: #14 ĐH Bách Khoa", nút chia sẻ Zalo/Messenger/Story IG, thời gian 1:12s). V1 không có backend/tài khoản nên sẽ bỏ các chỉ số này khi dựng React.
   - Màn câu hỏi: ở bản mobile đáp án đúng tô nền xanh nhạt chữ đậm thay vì nền `#2E7D32` chữ trắng; khi code sẽ tô nền `#2E7D32` chữ trắng thống nhất cả desktop và mobile, và bỏ nút "Báo lỗi câu hỏi / Chia sẻ mẹo này", dùng nhãn nút đúng plan (`Câu tiếp` / `Xem kết quả`).
   - Màn kết quả mobile ghi nút `"Về Vườn Xem SHADE"`, khi code sẽ dùng đúng nhãn `"Xem SHADE"`.
4. **Về chúng tôi:**
   - Bản mobile có thẻ chỉ số minh hoạ thêm (`5.000 Sinh viên`, `10+ Trạm Xanh`, `42°C hè`) và câu dẫn phụ ở đầu trang; nội dung chính vẫn giữ nguyên văn 5 đoạn từ spec §6.1. Khi code chỉ giữ 5 đoạn nguyên văn và nút `"Chơi lại từ đầu"`.
