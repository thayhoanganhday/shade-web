# Website SHADE (Bóng) — Bản thiết kế

Ngày: 2026-11-30 · Nguồn: proposal "Erratic Weather Condition in Hanoi" (Aura Farmers, Round 1 Swin Media Talent), trang 4 (mascot) và trang 6 (Integrated Activities).

## 1. Mục đích và lý do

Website demo cho ban giám khảo vòng sau, cho thấy ý tưởng "mỗi hành động làm SHADE mọc thêm lá" vận hành thật. Website phải **launch được** (có link public) để nhóm và BGK thử trên điện thoại/laptop.

Người dùng mục tiêu theo proposal: sinh viên Hà Nội 18–22 tuổi. Mục tiêu nội dung: kiến thức cơ bản về cách cây bị ảnh hưởng bởi thời tiết thất thường (nắng gắt, ngập úng, rét, bão) và cách bảo vệ cây.

## 2. Mục tiêu / Không làm / Thất bại nếu

**Mục tiêu**
- Trang chủ: SHADE bắt đầu trụi lá, mọc thêm 1 lá mỗi khi người dùng hoàn thành 1 lượt game.
- Game: lượt 5 câu trắc nghiệm về cây và thời tiết khắc nghiệt; hoàn thành lượt → +1 lá, câu đúng → +xu.
- Dùng xu mua đồ trang trí cho SHADE.
- Trang "Về chúng tôi".
- Deploy công khai trên Vercel.

**Không làm (v1)**
- Bản đồ điểm nghỉ (Rest Spot Map).
- Backend, tài khoản, đăng nhập, bộ đếm lá chung cho mọi người, chống gian lận.
- Đa ngôn ngữ (chỉ tiếng Việt).

**Thất bại nếu** (dù kỹ thuật chạy được)
- Demo hỏng giữa buổi trình bày (trang trắng, mất tiến trình khi F5, nút không phản hồi trên điện thoại).
- Người chơi chỉ "cày xu" mà không đọc giải thích — vì thế mỗi câu phải hiện giải thích ngắn sau khi trả lời.
- Lẫn lộn lá và xu (proposal, mục Risk Management: lá và xu là hai đơn vị riêng).

## 3. Ràng buộc

- Toàn bộ chữ trên web bằng tiếng Việt; font phải hiển thị đúng dấu tiếng Việt.
- Chạy hoàn toàn phía trình duyệt; dữ liệu lưu `localStorage`.
- Một người một cây; không có khái niệm người dùng khác.
- UI dựng bằng Stitch MCP trong Antigravity; plan đọc bằng superpowers.
- Responsive: dùng tốt từ màn hình 360px đến laptop.
- Không dùng ảnh mascot tham khảo trong proposal (nguồn Pinterest/Alamy có bản quyền).

## 4. Các cách đã cân nhắc

| Cách | Đánh đổi | Kết quả |
|---|---|---|
| **A. Vite + React + TypeScript + Tailwind, localStorage, deploy Vercel** | Thêm bước chuyển HTML Stitch → component React; đổi lại SHADE cập nhật tự nhiên theo state, logic game/cửa hàng tách riêng và test được | **Chọn** |
| B. HTML Stitch + JavaScript thuần | Nhanh lúc đầu, nhưng tự cập nhật DOM khi SHADE đổi; logic rải rác, khó test; mỗi lần sửa UI phải ghép lại JS | Loại |
| C. Next.js | Thừa cho site không backend, không cần SEO | Loại |

Người dùng chọn đi tiếp khi xác nhận "phải launch được để test thử"; Vercel là lựa chọn của Claude.

## 5. Những điều người dùng đã quyết

- Bỏ Rest Spot Map.
- SHADE là cây riêng của từng người; v1 coi như một người, "hoạt động được đã".
- Mục đích: demo cho BGK, nhưng phải deploy được.
- Tiếng Việt.
- Ngân hàng 15 câu hỏi.

## 6. Thiết kế

### 6.1 Trang và điều hướng

Thanh điều hướng: **Trang chủ · Trò chơi · Về chúng tôi**. *(Đề xuất của Claude: thêm mục "Bản đồ" mờ, nhãn "Sắp ra mắt", không bấm được, để BGK thấy đủ 4 trang như proposal — người dùng có thể bỏ.)*

```
┌──────────────────────────────────────────┐
│ SHADE  Trang chủ  Trò chơi  Về chúng tôi │
├──────────────────────────────────────────┤
│        🍃 3 lá        🪙 120 xu          │
│              [ SHADE SVG ]               │
│   "Mình cần thêm lá để che nắng cho..."  │
│   [ Chơi ngay ]   [ Trang trí SHADE ]    │
│  ── Tủ đồ: Chậu | Mũ | Hoa | Nền ──      │
└──────────────────────────────────────────┘
```

**Trang chủ (`/`)**
- SHADE ở giữa, số lá và số xu hiển thị riêng (biểu tượng lá xanh / đồng xu vàng).
- Câu thoại của SHADE đổi theo số lá (0 lá: than nắng nóng; nhiều lá: cảm ơn).
- Nút "Chơi ngay" → `/tro-choi`.
- Khu "Tủ đồ": 4 nhóm đồ trang trí, mua bằng xu, trang bị/bỏ trang bị. *(Claude gộp phần "tùy biến cây" vào trang chủ vì SHADE và cây riêng là một.)*

**Trò chơi (`/tro-choi`)**
- Màn bắt đầu → 5 câu lần lượt → màn kết quả.
- Mỗi câu: 4 đáp án dạng thẻ (phong cách quiz "Did you know?" trong proposal trang 6). Chọn đáp án → khoá lại, tô đúng/sai, hiện giải thích, nút "Câu tiếp".
- Màn kết quả: số câu đúng, "+1 lá", "+N xu", hiệu ứng lá mọc, nút "Xem SHADE" và "Chơi lượt mới".

**Về chúng tôi (`/ve-chung-toi`)**
- Vấn đề: thời tiết Hà Nội thất thường (nắng nóng kéo dài, rét đậm, bão, ngập, ô nhiễm không khí) và người lao động ngoài trời chịu ảnh hưởng nặng.
- Vì sao chọn cây, vì sao có SHADE (proposal trang 4).
- Sứ mệnh: kéo gần khoảng cách tâm lý về biến đổi khí hậu với Gen Z theo không gian (Hà Nội), con người (người lao động ngoài trời), thời gian (thời tiết hôm nay).
- Nhóm Aura Farmers: Phương Linh, Gia Hân, Minh Khuê, Thanh Vân. *(Claude tự thêm dấu cho tên — nhóm cần kiểm tra.)*
- Nút nhỏ "Chơi lại từ đầu" (có hộp xác nhận) — xoá toàn bộ tiến trình, dùng trước mỗi buổi demo.

**Nội dung nháp trang "Về chúng tôi"** (Claude viết từ proposal; nhóm duyệt lại câu chữ). Người xây dùng nguyên văn đoạn dưới:

> **Hà Nội đang nóng hơn, lạnh hơn, thất thường hơn.** Những đợt nắng nóng kéo dài, rét đậm bất chợt, bão, ngập và bụi mịn đang trở thành chuyện thường ngày. Người chịu ảnh hưởng nặng nhất là những người làm việc ngoài trời — shipper, xe ôm, người bán hàng rong — những người không có một chỗ làm cố định để trú nắng, trú mưa.
>
> **Vì sao là cây?** Cây xanh hấp thụ CO₂, giữ lại bụi mịn và làm mát thành phố. Nhưng chính cây cũng đang khổ sở vì thời tiết thất thường: nắng gắt làm cây sốc nhiệt, cháy lá, héo rũ; ngập úng khiến rễ không thở được và cây có thể chết.
>
> **Gặp SHADE (Bóng).** SHADE là một cái cây đang cần thêm lá để che bóng cho những người xung quanh. Mỗi khi bạn học thêm một điều về cách bảo vệ cây, SHADE lại mọc thêm một chiếc lá.
>
> **Sứ mệnh của chúng mình.** Biến đổi khí hậu thường được nghĩ là chuyện xa xôi. Chúng mình muốn kéo nó lại gần sinh viên Hà Nội: ở ngay thành phố này, với những người lao động bạn gặp mỗi ngày, và trong thời tiết của chính hôm nay.
>
> **Aura Farmers** — Phương Linh · Gia Hân · Minh Khuê · Thanh Vân

### 6.2 Quy tắc game

- Lượt chơi = 5 câu lấy từ ngân hàng 15 câu, **không lặp** cho tới khi đã dùng hết 15 câu (3 lượt); sau đó xáo lại toàn bộ. Thứ tự "bộ bài" lưu trong `localStorage` để F5 không làm lặp câu.
- Thứ tự 4 đáp án được xáo mỗi lần hiện câu.
- **+10 xu** mỗi câu đúng (tối đa 50 xu/lượt).
- **+1 lá** khi hoàn thành lượt, không phụ thuộc điểm (proposal: "each time a set of questions is completed").
- Thoát giữa lượt (F5, chuyển trang): lượt dở bị huỷ, không cộng gì; xu và lá chỉ cộng một lần, lúc vào màn kết quả.
- 5 câu của một lượt bị **rút khỏi bộ bài ngay khi bắt đầu lượt** (ghi `localStorage` lúc bắt đầu). Bỏ dở lượt thì 5 câu đó vẫn coi như đã dùng, để F5 không lặp lại câu vừa thấy. *(Quyết định của Claude.)*

### 6.3 SHADE

- Vẽ bằng SVG trong code, phong cách cartoon thân thiện: thân cây nâu có mặt và tay cành (tinh thần ảnh tham khảo trang 4, nhưng là hình vẽ mới).
- **12 ô lá** cố định trên tán; số lá hiển thị = `min(lá, 12)`. Quá 12 lá thì tán đầy và hiện nhãn "+N".
- Các lớp đồ trang trí đè lên: Nền (sau cùng), Chậu (dưới gốc), Hoa (trên tán), Mũ (đỉnh tán). Mỗi nhóm trang bị tối đa 1 món.
- Khi tăng lá: lá mới có hiệu ứng mọc (scale + fade), tôn trọng `prefers-reduced-motion`.

### 6.4 Cửa hàng (Tủ đồ)

| Nhóm | Món | Giá (xu) |
|---|---|---|
| Chậu | Chậu đất nung | 30 |
| Chậu | Chậu gốm xanh | 60 |
| Mũ | Nón lá | 40 |
| Mũ | Mũ len (cho ngày rét) | 50 |
| Hoa | Hoa sữa | 50 |
| Hoa | Hoa phượng | 80 |
| Nền | Hồ Gươm | 100 |
| Nền | Phố cổ mùa mưa | 120 |

*(Danh sách và giá là đề xuất của Claude: sau 1 lượt điểm cao mua được món rẻ nhất, sau 2–3 lượt mua được nền — vừa nhịp một buổi demo.)* Không đủ xu → nút mua bị vô hiệu và ghi "Còn thiếu N xu". Món đã mua không mua lại được.

### 6.5 Dữ liệu lưu

Một khoá `localStorage` duy nhất `shade:v1` chứa: số lá, số xu, danh sách món đã mua, món đang trang bị theo nhóm, thứ tự bộ câu hỏi còn lại. Nếu `localStorage` không đọc được hoặc dữ liệu hỏng → bắt đầu từ trạng thái mới, web vẫn chạy (chỉ không nhớ được sau F5).

### 6.6 Phong cách hình ảnh (cho Stitch)

Lấy từ proposal:
- Nền: gradient trời vàng → cam (#FFE9A8 → #FF8A1F) với mây trắng mờ.
- Chữ tiêu đề nâu đậm (#4A3426), chữ thường nâu (#5C4433).
- Khối game: xanh lá đậm (#2E7D32) và xanh nhạt (#DCEDC1), thẻ đáp án trắng bo tròn.
- Font: **Be Vietnam Pro** (Google Fonts, hỗ trợ đầy đủ tiếng Việt), tiêu đề đậm 700–800.
- Bo góc lớn, cảm giác thân thiện, Gen Z.

Mã màu là đề xuất của Claude, lấy gần đúng từ ảnh proposal.

**Cách dùng Stitch** *(quyết định của Claude)*: chưa có màn hình Stitch nào. Bước đầu của việc xây là dùng Stitch MCP sinh 3 màn hình (Trang chủ, Trò chơi gồm câu hỏi và kết quả, Về chúng tôi), kèm khung mobile, theo đúng mục 6.1 và 6.6. Nhóm duyệt các màn hình đó trước khi code. Khi đã duyệt, **Stitch quyết về bố cục và hình thức**, còn **bản thiết kế này quyết về hành vi và nội dung** (quy tắc game, giá, câu hỏi, chữ). Nếu Stitch MCP không dùng được thì viết tay bằng Tailwind theo 6.6.

### 6.7 Deploy

GitHub repo → Vercel (import project, preset Vite). Router phía client cần rewrite mọi đường dẫn về `index.html` (`vercel.json`) để F5 tại `/tro-choi` không lỗi 404.

## 7. Ngân hàng 15 câu hỏi

Đáp án đúng được đánh dấu ✅. Giải thích hiện sau khi người chơi trả lời.

1. **Trời nắng gắt kéo dài, nên tưới cây vào lúc nào?**
   A. 11–13 giờ trưa · B. Sáng sớm hoặc chiều mát ✅ · C. Lúc nắng gắt nhất để hạ nhiệt cho cây · D. Chỉ khi lá đã rụng
   *Giải thích:* Buổi trưa nước bốc hơi rất nhanh và đất đang nóng; tưới sáng sớm hoặc chiều mát giúp rễ hút được nhiều nước hơn.

2. **Sau nhiều ngày nắng nóng, mép lá khô và chuyển nâu là dấu hiệu gì?**
   A. Cây sắp ra hoa · B. Cây bị bón thừa phân · C. Lá bị cháy do nóng và thiếu nước ✅ · D. Cây đang lớn nhanh
   *Giải thích:* Nắng gắt gây sốc nhiệt và cháy lá: cây mất nước qua lá nhanh hơn lượng rễ hút lên.

3. **Vì sao ngập úng lâu ngày có thể làm cây chết?**
   A. Rễ thiếu oxy nên không hút được nước và dinh dưỡng ✅ · B. Nước làm thân cây quá nặng · C. Nước mưa chứa chất độc · D. Cây hút quá nhiều dinh dưỡng
   *Giải thích:* Đất ngập nước đẩy hết không khí ra; rễ "ngạt" nên không hút được nước và dinh dưỡng, cây phải dùng dần dự trữ và dễ chết.

4. **Phủ rơm, lá khô quanh gốc cây có tác dụng gì khi trời nóng?**
   A. Đuổi chim · B. Giữ ẩm và giảm nhiệt độ cho đất ✅ · C. Làm cây ra quả sớm · D. Không có tác dụng gì
   *Giải thích:* Lớp phủ gốc che đất khỏi nắng trực tiếp, giảm bốc hơi nước và giữ rễ mát hơn.

5. **Trước mùa mưa bão, việc nào giúp cây xanh đường phố ít bị gãy đổ?**
   A. Tưới thật nhiều nước · B. Bón thêm phân · C. Quấn đèn trang trí quanh thân · D. Cắt tỉa cành khô, cành sâu bệnh và tán quá dày ✅
   *Giải thích:* Tán gọn giảm sức cản gió; cành khô, sâu bệnh là những cành dễ gãy rơi nhất khi có bão.

6. **Cây xanh làm mát không khí thành phố bằng cách nào?**
   A. Tạo bóng râm và thoát hơi nước qua lá ✅ · B. Hút nhiệt xuống rễ · C. Tỏa khí lạnh từ thân · D. Chặn hoàn toàn gió
   *Giải thích:* Bóng cây che nắng cho mặt đường, còn hơi nước thoát qua lá lấy đi nhiệt — giống như mồ hôi làm mát cơ thể.

7. **Cây xanh hấp thụ khí nào khi quang hợp, góp phần giảm biến đổi khí hậu?**
   A. Oxy (O₂) · B. Carbon dioxide (CO₂) ✅ · C. Nitơ (N₂) · D. Hydro (H₂)
   *Giải thích:* Cây lấy CO₂ — khí nhà kính chính — để tạo chất hữu cơ và thải ra oxy.

8. **Sau bão, bạn thấy một cây lớn bị nghiêng, bật gốc một phần. Nên làm gì?**
   A. Đứng trú mưa dưới gốc cây · B. Tự trèo lên chặt cành · C. Tránh xa và báo cho chính quyền hoặc đơn vị quản lý cây xanh ✅ · D. Dùng xe máy kéo cây thẳng lại
   *Giải thích:* Cây bật gốc có thể đổ bất cứ lúc nào; xử lý cần thiết bị và người có chuyên môn.

9. **Khi trời rét đậm, cách nào giúp bảo vệ cây non trồng trong chậu?**
   A. Đưa vào chỗ kín gió hoặc che chắn gió lạnh, tưới ít đi ✅ · B. Tưới nhiều nước lạnh hơn · C. Để ngoài trời cho quen gió · D. Bón thật nhiều phân đạm
   *Giải thích:* Gió lạnh làm lá non bị tổn thương; khi lạnh cây hút ít nước, tưới nhiều dễ gây úng rễ.

10. **Cây héo rũ vào trưa nắng nhưng tươi lại vào chiều tối. Điều này cho thấy gì?**
    A. Cây đã chết · B. Cây không cần nước · C. Cây bị sâu đục thân · D. Buổi trưa cây mất nước nhanh hơn lượng rễ hút lên, cần đủ nước ✅
    *Giải thích:* Héo tạm thời là cách cây giảm mất nước khi nóng; nếu kéo dài nhiều ngày cây sẽ suy yếu, nên cần giữ đất đủ ẩm.

11. **Cây mới trồng trong mùa nắng nóng cần gì nhất?**
    A. Tưới đủ nước đều đặn và che bớt nắng trong những tuần đầu ✅ · B. Bón thật nhiều phân ngay · C. Cắt bỏ hết lá · D. Không cần chăm vì cây tự thích nghi
    *Giải thích:* Rễ cây mới trồng còn yếu, chưa hút đủ nước; nắng gắt dễ làm cây héo chết trước khi bén rễ.

12. **Bê tông, nhựa đường đổ kín sát gốc cây gây hại như thế nào?**
    A. Làm cây mọc quá nhanh · B. Nước và không khí khó thấm xuống rễ ✅ · C. Làm lá đổi màu đẹp hơn · D. Không ảnh hưởng gì
    *Giải thích:* Rễ cần nước và không khí từ đất; gốc bị bịt kín khiến cây yếu, rễ nông và dễ đổ khi gió bão.

13. **Cây xanh giúp giảm bụi mịn trong không khí chủ yếu bằng cách nào?**
    A. Biến bụi thành nước · B. Đẩy bụi lên cao · C. Lá giữ lại bụi trên bề mặt ✅ · D. Rễ hút bụi từ không khí
    *Giải thích:* Bề mặt lá (nhất là lá có lông, nhám) bám giữ hạt bụi; mưa sẽ rửa bụi xuống đất.

14. **Sau trận mưa lớn, chậu cây bị đọng nước. Nên làm gì?**
    A. Để yên cho cây uống dần · B. Bón phân ngay · C. Đổ bớt nước đọng và kiểm tra lỗ thoát nước của chậu ✅ · D. Tưới thêm cho đều
    *Giải thích:* Nước đọng lâu làm rễ thối; chậu cần thoát nước tốt để rễ có không khí.

15. **Hành động nào giúp bảo vệ cây xanh trên phố?**
    A. Buộc xe hoặc dây phơi vào thân cây · B. Không đóng đinh, treo biển quảng cáo lên thân cây ✅ · C. Đổ nước rửa bát vào gốc cây · D. Bẻ cành làm đồ trang trí
    *Giải thích:* Đinh và dây buộc làm rách vỏ, tạo vết thương cho nấm bệnh xâm nhập, cây yếu và dễ gãy.

Phân bố đáp án đúng: A ×4, B ×5, C ×4, D ×2 (không quan trọng vì đáp án được xáo khi hiển thị).

## 7b. Thứ tự làm

Chưa có ngày demo. *(Quyết định của Claude)*: deploy lên Vercel ngay sau khi dựng khung, rồi làm Game và Trang chủ trước, cửa hàng và trang trí sau. Như vậy lúc nào cũng có sẵn một link chạy được.

## 8. Để lại cho người xây (builder)

- Cấu trúc thư mục, tên component, thư viện router (React Router đề xuất), thư viện test (Vitest + Testing Library đề xuất).
- Chi tiết vẽ SVG của SHADE và các món trang trí, vị trí 12 ô lá.
- Hiệu ứng chuyển cảnh, âm thanh (không bắt buộc).
- Câu thoại SHADE theo số lá (3–4 câu, giọng thân thiện).

## 9. Việc nhóm tự làm

- Tạo tài khoản GitHub và Vercel (nếu chưa có), kết nối repo để deploy.
- Kiểm tra lại 15 câu hỏi về độ chính xác và giọng văn.
- Kiểm tra tên thành viên và nội dung trang "Về chúng tôi".
- Trước mỗi buổi demo: bấm "Chơi lại từ đầu".
