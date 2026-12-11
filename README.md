# Keep The SHADE: website chiến dịch của Aura Farmers

Website demo cho chiến dịch **SHADE (Bóng)** về thời tiết thất thường ở Hà Nội. Người chơi trả lời câu hỏi về cách bảo vệ cây xanh. Mỗi lượt gồm 10 câu rút từ ngân hàng 50 câu. Mỗi lượt chơi xong, cây SHADE mọc thêm một lá, còn xu kiếm được dùng để mua đồ trang trí cho SHADE.

- **Web đang chạy:** [https://keep-the-shade-web-phi.vercel.app](https://keep-the-shade.vercel.app/)
- **Bản thiết kế (luật chơi, nội dung):** [`docs/superpowers/specs/2026-11-30-shade-website-design.md`](docs/superpowers/specs/2026-11-30-shade-website-design.md)
- **Màn hình thiết kế Stitch:** [`design/stitch/`](design/stitch/)

Luật nhanh: mỗi lượt 10 câu (3 Dễ, 5 Vừa, 2 Khó), +5 xu cho mỗi câu đúng, +1 lá khi hoàn thành lượt. Các câu không lặp lại cho đến khi dùng hết ngân hàng.

Web chạy hoàn toàn trên trình duyệt: không có backend, không cần đăng nhập. Tiến trình của người chơi (lá, xu, đồ đã mua) lưu trong `localStorage` của trình duyệt, khoá `shade:v1`.

---

## 1. Cài đặt lần đầu

Cần cài trước:
- **Git**: https://git-scm.com/downloads
- **Node.js bản LTS**: https://nodejs.org

Trước khi tải code về, bạn phải nhận lời mời làm collaborator trên GitHub. Lời mời được gửi qua email, hoặc xem ở https://github.com/notifications.

Mở PowerShell hoặc Terminal rồi chạy:

```powershell
git clone https://github.com/thayhoanganhday/shade-web.git
cd shade-web
npm install
npm run dev
```

Mở địa chỉ mà terminal in ra, thường là http://localhost:5173. Mỗi khi bạn lưu file, web sẽ tự cập nhật.

---

## 2. Quy trình sửa code

> **Không push thẳng lên `main`.** Mỗi việc làm trên một nhánh riêng, sau đó mở Pull Request. Trưởng nhóm duyệt và merge thì thay đổi mới lên web.

**Bước 1: Lấy code mới nhất và tạo nhánh**

```powershell
git checkout main
git pull
git checkout -b ten-nhanh-cua-ban
```

Đặt tên nhánh ngắn, không dấu, nói rõ việc cần làm, ví dụ `sua-cau-hoi-so-5` hoặc `them-mon-mu-bao-hiem`.

**Bước 2: Sửa code rồi kiểm tra**

```powershell
npm test -- --run
npm run build
```

Cả hai lệnh phải chạy xong không có lỗi. Test nào báo đỏ thì sửa cho qua rồi mới commit.

**Bước 3: Commit và push**

```powershell
git add -A
git commit -m "Sửa câu hỏi số 5 cho dễ hiểu hơn"
git push -u origin ten-nhanh-cua-ban
```

**Bước 4: Mở Pull Request**

Vào trang repo trên GitHub, bấm **Compare & pull request**, ghi ngắn gọn bạn đã sửa gì rồi bấm **Create pull request**. Trưởng nhóm sẽ xem lại và merge. Vercel tự deploy lên web sau khoảng 1 phút.

**Nếu báo conflict:** chạy `git pull origin main` trên nhánh của bạn, mở các file bị báo conflict, giữ lại phần đúng, xoá các dòng `<<<<<<<`, `=======`, `>>>>>>>`, rồi commit và push lại.

---

## 3. Muốn sửa gì thì mở file nào

| Muốn sửa | File | Lưu ý |
|---|---|---|
| Câu hỏi, đáp án, giải thích | `src/content/questions.ts` | Ngân hàng hiện có 50 câu: 18 Dễ, 20 Vừa, 12 Khó. Mỗi câu có `difficulty` (`'easy'`, `'medium'`, `'hard'`). `correctIndex` là vị trí đáp án đúng: A=0, B=1, C=2, D=3. Thêm hoặc bớt câu thì phải sửa số lượng trong `src/content/content.test.ts`. Mỗi nhóm độ khó phải đủ số câu để rút một lượt (xem bên dưới). |
| Chữ trên trang Về chúng tôi, tên thành viên | `src/content/about.ts` | Có test kiểm tra tên 4 thành viên trong `src/pages/AboutPage.test.tsx`. |
| Món đồ, giá xu | `src/content/shopItems.ts` | Có test kiểm tra danh sách và giá trong `src/content/content.test.ts`. |
| Hình vẽ của món đồ | hàm `ItemArt` trong `src/components/Shade.tsx` | Món mới cần thêm một `case` có `id` trùng với id trong `shopItems.ts`. |
| Hình SHADE (thân, mặt, vị trí 12 lá) | `src/components/Shade.tsx` | Vẽ bằng SVG, khung toạ độ `0 0 240 280`. |
| Câu thoại của SHADE | `src/lib/shadeLines.ts` | |
| Số xu mỗi câu, số câu mỗi lượt | `src/game/rewards.ts` | Hiện là 10 câu mỗi lượt, 5 xu mỗi câu đúng. Đổi số thì phải sửa test theo. |
| Cơ cấu độ khó mỗi lượt | `ROUND_COMPOSITION` trong `src/game/deck.ts` | Hiện là 3 Dễ, 5 Vừa, 2 Khó, xếp theo thứ tự Dễ → Vừa → Khó. Tổng phải bằng `ROUND_SIZE`. |
| Trang chủ, Tủ đồ | `src/pages/HomePage.tsx`, `src/components/Wardrobe.tsx` | |
| Trang Trò chơi, màu thẻ câu hỏi | `src/pages/GamePage.tsx` | Thẻ câu hỏi đổi màu theo độ khó: Dễ nền xanh lá, Vừa nền vàng be, Khó nền đỏ. Màu nằm trong `DIFFICULTY_META`. |
| Thanh điều hướng, khung trang | `src/components/NavBar.tsx`, `src/components/Layout.tsx` | |
| Màu sắc, font | `tailwind.config.js` | Màu chính: `leaf` (xanh lá), `bark` (nâu), `sky-from` / `sky-to` (nền trời). |

**Mẹo:** mỗi bạn nên phụ trách một file khác nhau. Hai người cùng sửa một file rất dễ bị conflict.

---

## 4. Cấu trúc thư mục

```
src/
  content/     nội dung: câu hỏi, món đồ, chữ trang Về chúng tôi
  game/        luật chơi: rút lượt theo độ khó, xáo câu hỏi, tính thưởng
  state/       lưu tiến trình vào localStorage
  lib/         hàm nhỏ: số lá hiển thị, câu thoại
  components/  SHADE, Tủ đồ, thanh điều hướng, bộ đếm
  pages/       3 trang: Trang chủ, Trò chơi, Về chúng tôi
  *.test.ts(x) test nằm ngay cạnh file nguồn
```

Công nghệ dùng: React 18, TypeScript, Vite, Tailwind CSS, React Router, Vitest.

---

## 5. Các lệnh hay dùng

| Lệnh | Tác dụng |
|---|---|
| `npm run dev` | Chạy web trên máy để xem thử |
| `npm test` | Chạy test, tự chạy lại mỗi khi lưu file (bấm `q` để thoát) |
| `npm test -- --run` | Chạy test một lần |
| `npm run build` | Kiểm tra lỗi TypeScript và build bản chính thức |
| `npm run lint` | Kiểm tra code bằng oxlint |

---

## 6. Trước buổi demo

Tiến trình được lưu riêng trên từng trình duyệt. Trên máy dùng để trình chiếu, vào trang **Về chúng tôi** và bấm **Chơi lại từ đầu** để SHADE quay về trạng thái trụi lá.

---

Nhóm **Aura Farmers**: Phương Linh · Gia Hân · Minh Khuê · Thanh Vân
