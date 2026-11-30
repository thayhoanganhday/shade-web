# Website SHADE (Bóng) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Website demo tiếng Việt cho chiến dịch SHADE: Trang chủ có SHADE mọc lá theo tiến trình, Trò chơi trắc nghiệm 5 câu/lượt từ ngân hàng 15 câu, Tủ đồ mua bằng xu, trang Về chúng tôi; deploy công khai trên Vercel.

**Architecture:** SPA React chạy hoàn toàn phía trình duyệt. Logic thuần (bộ bài câu hỏi, phần thưởng, mua/trang bị đồ, đọc/ghi `localStorage`) nằm trong các module TypeScript không phụ thuộc React và có unit test; một React Context bọc logic đó cho các trang. SHADE là component SVG nhận `leaves` và `equipped`. UI lấy từ màn hình Stitch đã được duyệt.

**Tech Stack:** Vite + React 18 + TypeScript, Tailwind CSS, React Router v6, Vitest + @testing-library/react + jsdom, Vercel.

**Spec:** `docs/superpowers/specs/2026-11-30-shade-website-design.md` (đọc cùng plan này; câu hỏi, giá, chữ trang Về chúng tôi lấy nguyên văn từ spec).

## Global Constraints

- Toàn bộ chữ hiển thị bằng tiếng Việt; font **Be Vietnam Pro** (Google Fonts, subset `vietnamese`).
- Không backend, không đăng nhập; dữ liệu chỉ trong `localStorage`, khoá `shade:v1`.
- Route: `/` (Trang chủ), `/tro-choi` (Trò chơi), `/ve-chung-toi` (Về chúng tôi). Mục "Bản đồ" trên nav mờ, nhãn "Sắp ra mắt", không bấm được.
- Lượt chơi 5 câu; **+10 xu** mỗi câu đúng; **+1 lá** mỗi lượt hoàn thành, không phụ thuộc điểm. Lá và xu luôn hiển thị tách riêng.
- SHADE có **12** ô lá; quá 12 thì hiện nhãn `+N`.
- Màu: nền gradient `#FFE9A8 → #FF8A1F`, tiêu đề `#4A3426`, chữ `#5C4433`, xanh đậm `#2E7D32`, xanh nhạt `#DCEDC1`.
- Dùng tốt từ 360px tới laptop, không cuộn ngang. Hiệu ứng tôn trọng `prefers-reduced-motion`.
- Không dùng ảnh mascot tham khảo trong proposal; SHADE và đồ trang trí vẽ bằng SVG mới.
- Sau khi màn hình Stitch được duyệt: Stitch quyết bố cục/hình thức; spec quyết hành vi/nội dung.

## Review Focus

1. `localStorage` bị chặn (chế độ ẩn danh, Safari) hoặc dữ liệu JSON hỏng → web vẫn chạy với trạng thái mới, không trang trắng. *(Task 4)*
2. Bấm "Xem kết quả" hai lần / component render lại → chỉ cộng thưởng một lần. *(Task 4 + Task 6)*
3. F5 giữa lượt → không cộng gì, và lượt sau không lặp 5 câu vừa thấy. *(Task 4)*
4. Mua khi thiếu xu hoặc mua lại món đã có → bị từ chối, xu không đổi, hiện "Còn thiếu N xu". *(Task 4 + Task 8)*
5. Mở thẳng / F5 tại `https://<app>.vercel.app/tro-choi` → không lỗi 404; màn hình 360px không cuộn ngang. *(Task 2 + Task 10, kiểm tra thủ công)*

---

## File Structure

```
shade-web/
  vercel.json                      rewrite mọi path về /index.html
  index.html                       <html lang="vi">, font Be Vietnam Pro
  design/stitch/                   ảnh + HTML xuất từ Stitch (tham chiếu)
  docs/superpowers/specs|plans/    spec + plan này
  src/
    main.tsx, App.tsx              router + ProgressProvider
    types.ts                       Question, Slot, ShopItem, Progress
    content/questions.ts           15 câu (spec §7)
    content/shopItems.ts           8 món (spec §6.4)
    content/about.ts               chữ trang Về chúng tôi (spec §6.1)
    game/deck.ts                   shuffle, drawRound
    game/rewards.ts                hằng số + roundReward
    state/storage.ts               load/save localStorage an toàn
    state/progress.ts              hàm thuần: startRound, applyRoundResult, buyItem, toggleEquip
    state/ProgressContext.tsx      Provider + useProgress
    lib/leaves.ts                  visibleLeaves, overflowLeaves
    lib/shadeLines.ts              câu thoại SHADE theo số lá
    components/Layout.tsx, NavBar.tsx, Shade.tsx, Wardrobe.tsx, Counters.tsx
    pages/HomePage.tsx, GamePage.tsx, AboutPage.tsx
  src/**/*.test.ts(x)              test cạnh file nguồn
```

---

### Task 1: Thiết kế màn hình bằng Stitch

**Files:**
- Create: `design/stitch/` (ảnh PNG + HTML xuất cho mỗi màn hình)

**Interfaces:**
- Produces: màn hình được duyệt cho Trang chủ (gồm Tủ đồ), Trò chơi (màn bắt đầu, câu hỏi đã trả lời, kết quả), Về chúng tôi — mỗi màn có bản desktop và mobile 360px.

- [ ] **Step 1: Sinh màn hình bằng Stitch MCP**

Prompt Stitch cho mỗi màn hình gồm: wireframe spec §6.1, bảng màu + font ở Global Constraints, phong cách "cartoon thân thiện, bo góc lớn, Gen Z, trời vàng-cam có mây", nhãn tiếng Việt thật (không lorem ipsum). Màn câu hỏi giống thẻ quiz xanh lá trong proposal: số thứ tự tròn, câu hỏi bên trái, 4 thẻ đáp án trắng (đáp án chọn đúng tô `#2E7D32`, sai tô đỏ nhạt), hộp giải thích bên dưới. SHADE trong mockup chỉ là chỗ giữ chỗ hình cây.

- [ ] **Step 2: Lưu kết quả vào `design/stitch/` và dừng để người dùng duyệt**

Expected: người dùng trả lời "duyệt" (hoặc yêu cầu sửa → quay lại Step 1). Không sang Task 2 trước khi duyệt.

---

### Task 2: Dựng khung dự án, điều hướng và deploy sớm

**Files:**
- Create: dự án Vite `shade-web` (`npm create vite@latest shade-web -- --template react-ts`), `vercel.json`, `src/App.tsx`, `src/components/Layout.tsx`, `src/components/NavBar.tsx`, 3 trang rỗng trong `src/pages/`
- Copy: spec và plan vào `docs/superpowers/`
- Test: `src/components/NavBar.test.tsx`

**Interfaces:**
- Produces: `<Layout>` bọc mọi trang; `App` định nghĩa route `/`, `/tro-choi`, `/ve-chung-toi`; `NavBar` đánh dấu mục đang mở bằng `aria-current="page"`.

- [ ] **Step 1: Tạo dự án, cài Tailwind, React Router, Vitest, Testing Library, jsdom; `git init`**

Thêm script `"test": "vitest"`. `index.html`: `lang="vi"`, title "SHADE (Bóng)", font Be Vietnam Pro. Tailwind config: khai báo màu ở Global Constraints làm token (`sky-from`, `sky-to`, `bark`, `ink`, `leaf`, `leaf-soft`).

- [ ] **Step 2: Viết test NavBar**

```tsx
it('hiện 3 mục điều hướng và mục Bản đồ bị vô hiệu', () => {
  render(<MemoryRouter initialEntries={['/tro-choi']}><NavBar /></MemoryRouter>);
  expect(screen.getByRole('link', { name: 'Trang chủ' })).toHaveAttribute('href', '/');
  expect(screen.getByRole('link', { name: 'Trò chơi' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Về chúng tôi' })).toHaveAttribute('href', '/ve-chung-toi');
  expect(screen.queryByRole('link', { name: /Bản đồ/ })).toBeNull();
  expect(screen.getByText('Sắp ra mắt')).toBeInTheDocument();
});
```

- [ ] **Step 3: Chạy `npm test -- --run src/components/NavBar.test.tsx`** — Expected: FAIL (NavBar chưa có)
- [ ] **Step 4: Viết `NavBar`, `Layout` (nền gradient + mây, nội dung giữa, footer nhỏ), `App` với 3 route, 3 trang chỉ có tiêu đề**
- [ ] **Step 5: Chạy lại test** — Expected: PASS
- [ ] **Step 6: Tạo `vercel.json`**

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

- [ ] **Step 7: Commit, push lên GitHub, import vào Vercel (preset Vite)** — *người dùng tạo repo GitHub và tài khoản Vercel; agent dừng để chờ.*
- [ ] **Step 8: Kiểm tra** — mở `https://<app>.vercel.app/tro-choi` trực tiếp rồi F5. Expected: thấy tiêu đề trang Trò chơi, không 404.

```bash
git add -A && git commit -m "feat: scaffold SHADE site with routing and Vercel config"
```

---

### Task 3: Dữ liệu câu hỏi, đồ trang trí và bộ bài

**Files:**
- Create: `src/types.ts`, `src/content/questions.ts`, `src/content/shopItems.ts`, `src/game/deck.ts`, `src/game/rewards.ts`
- Test: `src/content/content.test.ts`, `src/game/deck.test.ts`, `src/game/rewards.test.ts`

**Interfaces:**
- Produces:
  - `type Question = { id: string; prompt: string; options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3; explanation: string }`
  - `type Slot = 'pot' | 'hat' | 'flower' | 'background'`
  - `type ShopItem = { id: string; slot: Slot; name: string; price: number }`
  - `QUESTIONS: Question[]` — id `q01`…`q15`, chép nguyên văn spec §7; `correctIndex` = vị trí đáp án ✅ (A=0…D=3).
  - `SHOP_ITEMS: ShopItem[]` — id: `pot-clay` (Chậu đất nung, 30), `pot-blue` (Chậu gốm xanh, 60), `hat-nonla` (Nón lá, 40), `hat-wool` (Mũ len, 50), `flower-hoasua` (Hoa sữa, 50), `flower-phuong` (Hoa phượng, 80), `bg-hoguom` (Hồ Gươm, 100), `bg-phoco` (Phố cổ mùa mưa, 120).
  - `shuffle<T>(items: readonly T[], rng?: () => number): T[]` (Fisher–Yates, không đổi mảng gốc)
  - `drawRound(deck: readonly string[], allIds: readonly string[], size: number, rng?: () => number): { roundIds: string[]; deck: string[] }`
  - `ROUND_SIZE = 5`, `COINS_PER_CORRECT = 10`, `roundReward(correct: number): { leaves: 1; coins: number }`

- [ ] **Step 1: Viết test**

```ts
// content.test.ts
it('có 15 câu hợp lệ, id không trùng', () => {
  expect(QUESTIONS).toHaveLength(15);
  expect(new Set(QUESTIONS.map(q => q.id)).size).toBe(15);
  for (const q of QUESTIONS) { expect(q.options).toHaveLength(4); expect(q.explanation.length).toBeGreaterThan(0); }
});
it('đáp án đúng khớp spec', () => {
  const ans = (id: string) => { const q = QUESTIONS.find(x => x.id === id)!; return q.options[q.correctIndex]; };
  expect(ans('q01')).toBe('Sáng sớm hoặc chiều mát');
  expect(ans('q07')).toBe('Carbon dioxide (CO₂)');
  expect(ans('q10')).toMatch(/^Buổi trưa cây mất nước nhanh hơn/);
  expect(ans('q15')).toMatch(/^Không đóng đinh/);
});
it('8 món, giá đúng', () => {
  expect(SHOP_ITEMS.map(i => [i.id, i.price])).toEqual([
    ['pot-clay',30],['pot-blue',60],['hat-nonla',40],['hat-wool',50],
    ['flower-hoasua',50],['flower-phuong',80],['bg-hoguom',100],['bg-phoco',120]]);
});

// deck.test.ts
const ALL = Array.from({ length: 15 }, (_, i) => `q${String(i + 1).padStart(2, '0')}`);
it('3 lượt liên tiếp dùng hết 15 câu, không lặp', () => {
  let deck: string[] = []; const seen: string[] = [];
  for (let r = 0; r < 3; r++) { const res = drawRound(deck, ALL, 5); seen.push(...res.roundIds); deck = res.deck; }
  expect(new Set(seen).size).toBe(15);
});
it('bộ bài còn thiếu thì lấy hết phần còn lại rồi bổ sung, không trùng trong một lượt', () => {
  const res = drawRound(['q01', 'q02'], ALL, 5);
  expect(res.roundIds.slice(0, 2)).toEqual(['q01', 'q02']);
  expect(new Set(res.roundIds).size).toBe(5);
});
it('shuffle không đổi mảng gốc', () => { const a = [1,2,3]; shuffle(a); expect(a).toEqual([1,2,3]); });

// rewards.test.ts
it('thưởng 1 lá và 10 xu/câu đúng', () => {
  expect(roundReward(0)).toEqual({ leaves: 1, coins: 0 });
  expect(roundReward(5)).toEqual({ leaves: 1, coins: 50 });
});
```

- [ ] **Step 2: Chạy `npm test -- --run src/content src/game`** — Expected: FAIL
- [ ] **Step 3: Viết các file theo Interfaces.** `drawRound`: lấy từ đầu `deck`; nếu không đủ `size`, nối thêm `shuffle(allIds)` đã loại các id vừa lấy, phần dư thành `deck` mới.
- [ ] **Step 4: Chạy lại** — Expected: PASS
- [ ] **Step 5: Commit** `feat: add question bank, shop items and deck logic`

---

### Task 4: Trạng thái người chơi và lưu trữ

**Files:**
- Create: `src/state/storage.ts`, `src/state/progress.ts`, `src/state/ProgressContext.tsx`
- Test: `src/state/storage.test.ts`, `src/state/progress.test.ts`, `src/state/ProgressContext.test.tsx`

**Interfaces:**
- Consumes: `drawRound`, `ROUND_SIZE`, `roundReward`, `QUESTIONS`, `SHOP_ITEMS` (Task 3)
- Produces:
  - `type Progress = { version: 1; leaves: number; coins: number; owned: string[]; equipped: Partial<Record<Slot, string>>; deck: string[] }`
  - `STORAGE_KEY = 'shade:v1'`; `initialProgress(): Progress`
  - `loadProgress(storage?: Storage | null): Progress` — không bao giờ throw; dữ liệu hỏng/sai version/sai kiểu → `initialProgress()`
  - `saveProgress(p: Progress, storage?: Storage | null): void` — nuốt lỗi
  - `startRound(p, allIds, rng?): { progress: Progress; roundIds: string[] }`
  - `applyRoundResult(p, correct: number): Progress`
  - `type BuyResult = { ok: true; progress: Progress } | { ok: false; reason: 'owned' } | { ok: false; reason: 'insufficient'; missing: number }`
  - `buyItem(p, item: ShopItem): BuyResult`
  - `toggleEquip(p, item: ShopItem): Progress` — chỉ với món đã sở hữu; trang bị thay món cùng slot; bấm lại món đang trang bị thì bỏ
  - `useProgress(): { progress: Progress; startRound(): string[]; finishRound(correct: number): boolean; buy(itemId: string): BuyResult; toggleEquip(itemId: string): void; reset(): void }` — `finishRound` trả `false` và không cộng gì nếu không có lượt đang mở (đã nhận thưởng hoặc chưa bắt đầu). Lượt đang mở chỉ giữ trong bộ nhớ (ref), không lưu, nên F5 huỷ lượt.

- [ ] **Step 1: Viết test**

```ts
// storage.test.ts
it('JSON hỏng → trạng thái mới', () => { localStorage.setItem('shade:v1', '{oops'); expect(loadProgress(localStorage)).toEqual(initialProgress()); });
it('storage ném lỗi → trạng thái mới, save không throw', () => {
  const bad = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } } as unknown as Storage;
  expect(loadProgress(bad)).toEqual(initialProgress());
  expect(() => saveProgress(initialProgress(), bad)).not.toThrow();
});
it('lưu rồi đọc lại', () => { const p = { ...initialProgress(), leaves: 2, coins: 70 }; saveProgress(p, localStorage); expect(loadProgress(localStorage)).toEqual(p); });

// progress.test.ts
it('startRound rút 5 câu khỏi bộ bài ngay', () => {
  const { progress, roundIds } = startRound(initialProgress(), ALL);
  expect(roundIds).toHaveLength(5); expect(progress.deck).toHaveLength(10);
  expect(progress.deck).not.toContain(roundIds[0]);
});
it('applyRoundResult cộng 1 lá và 10 xu/câu', () => { expect(applyRoundResult(initialProgress(), 3)).toMatchObject({ leaves: 1, coins: 30 }); });
it('thiếu xu → từ chối, báo số thiếu', () => {
  const r = buyItem({ ...initialProgress(), coins: 20 }, item('pot-clay'));
  expect(r).toEqual({ ok: false, reason: 'insufficient', missing: 10 });
});
it('mua lại món đã có → từ chối, xu không đổi', () => {
  const p = { ...initialProgress(), coins: 100, owned: ['pot-clay'] };
  expect(buyItem(p, item('pot-clay'))).toEqual({ ok: false, reason: 'owned' });
});
it('mua thành công trừ xu, chưa tự trang bị', () => {
  const r = buyItem({ ...initialProgress(), coins: 45 }, item('pot-clay'));
  expect(r.ok && r.progress).toMatchObject({ coins: 15, owned: ['pot-clay'], equipped: {} });
});
it('toggleEquip thay món cùng slot và bỏ khi bấm lại', () => {
  let p = { ...initialProgress(), owned: ['pot-clay', 'pot-blue'] };
  p = toggleEquip(p, item('pot-clay')); p = toggleEquip(p, item('pot-blue'));
  expect(p.equipped.pot).toBe('pot-blue');
  expect(toggleEquip(p, item('pot-blue')).equipped.pot).toBeUndefined();
});

// ProgressContext.test.tsx (renderHook với ProgressProvider)
it('finishRound chỉ thưởng một lần cho một lượt', () => {
  act(() => { h.result.current.startRound(); });
  act(() => { expect(h.result.current.finishRound(4)).toBe(true); });
  act(() => { expect(h.result.current.finishRound(4)).toBe(false); });
  expect(h.result.current.progress).toMatchObject({ leaves: 1, coins: 40 });
});
it('F5 giữa lượt: không thưởng, lượt sau không lặp câu', () => {
  let first: string[] = [];
  act(() => { first = h.result.current.startRound(); });
  h.unmount(); const h2 = renderProvider();          // mô phỏng tải lại trang
  act(() => { expect(h2.result.current.finishRound(5)).toBe(false); });
  let second: string[] = [];
  act(() => { second = h2.result.current.startRound(); });
  expect(second.filter(id => first.includes(id))).toEqual([]);
  expect(h2.result.current.progress.leaves).toBe(0);
});
it('reset xoá tiến trình', () => { /* sau 1 lượt, reset() → progress == initialProgress() */ });
```

- [ ] **Step 2: Chạy `npm test -- --run src/state`** — Expected: FAIL
- [ ] **Step 3: Viết `storage.ts`, `progress.ts` (hàm thuần), `ProgressContext.tsx`** (state khởi tạo bằng `loadProgress(window.localStorage)` bọc try/catch; mỗi lần đổi thì `saveProgress`; `startRound` gọi `saveProgress` ngay để bộ bài được ghi lúc bắt đầu lượt).
- [ ] **Step 4: Chạy lại** — Expected: PASS
- [ ] **Step 5: Bọc `App` trong `ProgressProvider`; commit** `feat: add player progress, storage and provider`

---

### Task 5: Component SHADE

**Files:**
- Create: `src/lib/leaves.ts`, `src/lib/shadeLines.ts`, `src/components/Shade.tsx`, `src/components/Counters.tsx`
- Test: `src/lib/leaves.test.ts`, `src/components/Shade.test.tsx`

**Interfaces:**
- Consumes: `Slot`, `SHOP_ITEMS` (Task 3)
- Produces:
  - `MAX_LEAF_SLOTS = 12`; `visibleLeaves(total: number): number`; `overflowLeaves(total: number): number`
  - `shadeLine(leaves: number): string` — 0 lá: than nóng ("Nắng quá… mình chẳng còn chiếc lá nào để che bóng cho ai cả."); 1–5; 6–11; ≥12: cảm ơn. Giọng thân thiện, xưng "mình".
  - `<Shade leaves={number} equipped={Partial<Record<Slot,string>>} />` — SVG có `role="img"` và `aria-label` dạng "SHADE có N lá"; mỗi lá hiển thị có `data-testid="leaf"`; mỗi lớp đồ có `data-item={id}`; nhãn `+N` khi tràn.
  - `<Counters leaves coins />` — hai khối riêng; biểu tượng 🍃/🪙 nằm trong `<span aria-hidden>` riêng, chữ số nằm trong phần tử riêng có nội dung đúng `"{N} lá"` và `"{N} xu"` (để test `getByText('3 lá')` khớp).

- [ ] **Step 1: Viết test**

```ts
it('giới hạn 12 ô lá', () => {
  expect(visibleLeaves(0)).toBe(0); expect(visibleLeaves(5)).toBe(5); expect(visibleLeaves(20)).toBe(12);
  expect(overflowLeaves(20)).toBe(8); expect(overflowLeaves(12)).toBe(0);
});
it('vẽ đúng số lá và nhãn tràn', () => {
  render(<Shade leaves={14} equipped={{}} />);
  expect(screen.getAllByTestId('leaf')).toHaveLength(12);
  expect(screen.getByText('+2')).toBeInTheDocument();
});
it('0 lá thì cây trụi', () => { render(<Shade leaves={0} equipped={{}} />); expect(screen.queryAllByTestId('leaf')).toHaveLength(0); });
it('vẽ lớp đồ đang trang bị', () => {
  const { container } = render(<Shade leaves={1} equipped={{ hat: 'hat-nonla', background: 'bg-hoguom' }} />);
  expect(container.querySelector('[data-item="hat-nonla"]')).not.toBeNull();
  expect(container.querySelector('[data-item="bg-hoguom"]')).not.toBeNull();
});
```

- [ ] **Step 2: Chạy `npm test -- --run src/lib src/components/Shade.test.tsx`** — Expected: FAIL
- [ ] **Step 3: Viết code.** SVG viewBox cố định, thứ tự lớp: nền → thân + mặt + tay cành → chậu → 12 lá ở toạ độ cố định trên tán → hoa → mũ. Lá mới mọc có animation scale/fade bằng CSS, tắt khi `prefers-reduced-motion: reduce`. Thân cây tông nâu `#8B5E3C`, lá `#2E7D32`/`#7CB342`.
- [ ] **Step 4: Chạy lại** — Expected: PASS
- [ ] **Step 5: Commit** `feat: add SHADE svg component and counters`

---

### Task 6: Trang Trò chơi

**Files:**
- Modify: `src/pages/GamePage.tsx`
- Test: `src/pages/GamePage.test.tsx`

**Interfaces:**
- Consumes: `useProgress().startRound/finishRound` (Task 4), `QUESTIONS`, `shuffle`, `ROUND_SIZE`, `COINS_PER_CORRECT` (Task 3), `Shade` (Task 5)
- Produces: luồng `start → question(0..4) → result` trong state cục bộ của trang.

- [ ] **Step 1: Viết test** (render trong `MemoryRouter` + `ProgressProvider`, `localStorage.clear()` trước mỗi test)

```tsx
it('chơi hết 5 câu thì +1 lá và hiện xu đúng', async () => {
  await user.click(screen.getByRole('button', { name: 'Bắt đầu' }));
  for (let i = 0; i < 5; i++) {
    expect(screen.getByText(`Câu ${i + 1}/5`)).toBeInTheDocument();
    await user.click(correctOptionButton());          // helper tìm đáp án đúng theo QUESTIONS
    expect(screen.getByRole('status')).toHaveTextContent(/Chính xác/);   // hộp giải thích
    await user.click(screen.getByRole('button', { name: i < 4 ? 'Câu tiếp' : 'Xem kết quả' }));
  }
  expect(screen.getByText('+1 lá')).toBeInTheDocument();
  expect(screen.getByText('+50 xu')).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('shade:v1')!)).toMatchObject({ leaves: 1, coins: 50 });
});
it('đã chọn đáp án thì các nút khoá lại', async () => {
  /* bắt đầu, chọn 1 đáp án sai → 4 nút đáp án đều disabled, hộp giải thích có "Chưa đúng" và đáp án đúng */
});
it('bấm "Xem kết quả" hai lần chỉ thưởng một lần', async () => {
  /* tới câu 5, double-click "Xem kết quả" → localStorage leaves === 1 */
});
it('"Chơi lượt mới" bắt đầu lượt với câu chưa gặp', async () => { /* 5 câu lượt 2 không trùng lượt 1 */ });
```

- [ ] **Step 2: Chạy `npm test -- --run src/pages/GamePage.test.tsx`** — Expected: FAIL
- [ ] **Step 3: Viết GamePage theo màn hình Stitch đã duyệt.** Thứ tự đáp án xáo một lần khi câu hiện lên (ghi nhớ trong state, không xáo lại khi render). Hộp giải thích `role="status"`: "Chính xác! " hoặc "Chưa đúng. Đáp án: …" + `explanation`. Màn kết quả: "Bạn trả lời đúng X/5 câu", "+1 lá", "+N xu", SHADE với số lá mới, nút "Xem SHADE" (→ `/`) và "Chơi lượt mới". `finishRound` gọi đúng một lần khi chuyển sang kết quả (dựa vào giá trị trả về `boolean`).
- [ ] **Step 4: Chạy lại** — Expected: PASS
- [ ] **Step 5: Commit + push** (Vercel tự deploy) `feat: add quiz game page`

---

### Task 7: Trang chủ

**Files:**
- Modify: `src/pages/HomePage.tsx`
- Test: `src/pages/HomePage.test.tsx`

**Interfaces:**
- Consumes: `useProgress().progress`, `Shade`, `Counters`, `shadeLine`

- [ ] **Step 1: Viết test**

```tsx
it('người mới: 0 lá, 0 xu, câu thoại trụi lá, nút Chơi ngay dẫn tới game', () => {
  renderHome();
  expect(screen.getByText('0 lá')).toBeInTheDocument(); expect(screen.getByText('0 xu')).toBeInTheDocument();
  expect(screen.getByText(shadeLine(0))).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Chơi ngay' })).toHaveAttribute('href', '/tro-choi');
});
it('đọc tiến trình đã lưu', () => {
  localStorage.setItem('shade:v1', JSON.stringify({ ...initialProgress(), leaves: 3, coins: 120 }));
  renderHome();
  expect(screen.getByText('3 lá')).toBeInTheDocument(); expect(screen.getAllByTestId('leaf')).toHaveLength(3);
});
```

- [ ] **Step 2: Chạy** — Expected: FAIL
- [ ] **Step 3: Viết HomePage theo Stitch:** Counters, SHADE lớn ở giữa, bong bóng thoại `shadeLine(leaves)`, nút "Chơi ngay", nút "Trang trí SHADE" (cuộn tới `#tu-do`), chỗ đặt `<section id="tu-do">` cho Task 8.
- [ ] **Step 4: Chạy lại** — Expected: PASS
- [ ] **Step 5: Commit + push** `feat: add home page with SHADE`

---

### Task 8: Tủ đồ (mua và trang bị)

**Files:**
- Create: `src/components/Wardrobe.tsx`
- Modify: `src/pages/HomePage.tsx` (gắn vào `#tu-do`)
- Test: `src/components/Wardrobe.test.tsx`

**Interfaces:**
- Consumes: `useProgress().buy/toggleEquip/progress`, `SHOP_ITEMS`, `BuyResult`

- [ ] **Step 1: Viết test**

```tsx
it('4 tab nhóm đồ: Chậu, Mũ, Hoa, Nền', () => { /* getByRole('tab', { name }) cho từng nhóm */ });
it('thiếu xu: nút mua bị khoá và ghi số còn thiếu', () => {
  seed({ coins: 20 });
  expect(within(card('Chậu đất nung')).getByRole('button', { name: /Mua/ })).toBeDisabled();
  expect(within(card('Chậu đất nung')).getByText('Còn thiếu 10 xu')).toBeInTheDocument();
});
it('mua rồi trang bị: xu giảm, SHADE có lớp đồ', async () => {
  seed({ coins: 45 });
  await user.click(within(card('Chậu đất nung')).getByRole('button', { name: 'Mua · 30 xu' }));
  expect(screen.getByText('15 xu')).toBeInTheDocument();
  await user.click(within(card('Chậu đất nung')).getByRole('button', { name: 'Trang bị' }));
  expect(document.querySelector('[data-item="pot-clay"]')).not.toBeNull();
  expect(within(card('Chậu đất nung')).getByRole('button', { name: 'Bỏ ra' })).toBeInTheDocument();
});
```

(Test chạy trên `HomePage` để thấy cả Counters và SHADE.)

- [ ] **Step 2: Chạy** — Expected: FAIL
- [ ] **Step 3: Viết Wardrobe:** tab theo slot; mỗi thẻ có hình SVG nhỏ của món, tên, giá; trạng thái nút: "Mua · N xu" / khoá + "Còn thiếu N xu" / "Trang bị" / "Bỏ ra".
- [ ] **Step 4: Chạy lại** — Expected: PASS
- [ ] **Step 5: Commit + push** `feat: add wardrobe shop`

---

### Task 9: Trang Về chúng tôi và nút chơi lại từ đầu

**Files:**
- Create: `src/content/about.ts`
- Modify: `src/pages/AboutPage.tsx`
- Test: `src/pages/AboutPage.test.tsx`

**Interfaces:**
- Consumes: `useProgress().reset`
- Produces: `ABOUT_SECTIONS: { heading: string; body: string }[]` — chép nguyên văn đoạn nháp ở spec §6.1 (5 mục: "Hà Nội đang nóng hơn…", "Vì sao là cây?", "Gặp SHADE (Bóng).", "Sứ mệnh của chúng mình.", "Aura Farmers").

- [ ] **Step 1: Viết test**

```tsx
it('hiện đủ 5 mục và tên 4 thành viên', () => {
  renderAbout();
  for (const s of ABOUT_SECTIONS) expect(screen.getByRole('heading', { name: s.heading })).toBeInTheDocument();
  for (const n of ['Phương Linh', 'Gia Hân', 'Minh Khuê', 'Thanh Vân']) expect(screen.getByText(new RegExp(n))).toBeInTheDocument();
});
it('Chơi lại từ đầu: huỷ thì giữ, xác nhận thì xoá', async () => {
  seed({ leaves: 3, coins: 90 });
  vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValueOnce(true);
  await user.click(screen.getByRole('button', { name: 'Chơi lại từ đầu' }));
  expect(JSON.parse(localStorage.getItem('shade:v1')!).leaves).toBe(3);
  await user.click(screen.getByRole('button', { name: 'Chơi lại từ đầu' }));
  expect(JSON.parse(localStorage.getItem('shade:v1')!)).toMatchObject({ leaves: 0, coins: 0 });
});
```

- [ ] **Step 2: Chạy** — Expected: FAIL
- [ ] **Step 3: Viết trang theo Stitch;** hộp xác nhận: "Xoá toàn bộ lá, xu và đồ trang trí của SHADE?"
- [ ] **Step 4: Chạy lại** — Expected: PASS
- [ ] **Step 5: Commit + push** `feat: add about page and reset`

---

### Task 10: Kiểm tra tổng và deploy bản demo

**Files:** không tạo mới (chỉ sửa lỗi nếu phát hiện)

- [ ] **Step 1: `npm test -- --run` và `npm run build`** — Expected: tất cả test PASS, build không lỗi TypeScript.
- [ ] **Step 2: Push, chờ Vercel deploy xong.**
- [ ] **Step 3: Kiểm tra thủ công trên link Vercel** (trình duyệt + chế độ mobile 360px):
  - Mở thẳng và F5 tại `/`, `/tro-choi`, `/ve-chung-toi` → không 404.
  - Chơi 1 lượt → về trang chủ thấy 1 lá; F5 vẫn còn.
  - F5 giữa lượt → không được thưởng.
  - Mua + trang bị 1 món → SHADE đổi.
  - 360px: không cuộn ngang, chữ tiếng Việt đủ dấu, nút bấm dễ chạm.
  - Cửa sổ ẩn danh: web vẫn chạy.
  - "Chơi lại từ đầu" đưa SHADE về trụi lá.
- [ ] **Step 4: Gửi link cho người dùng kèm danh sách kiểm tra trên và kết quả.**
