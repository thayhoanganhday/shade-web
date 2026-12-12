export const FUN_FACTS: readonly string[] = [
  'Cây sấu và cây xà cừ cổ thụ ở đường Phan Đình Phùng giúp nhiệt độ mặt đường giảm tới 4–6°C vào những ngày nắng đỉnh điểm 40°C!',
  'Một tán cây trưởng thành có công suất làm mát tương đương 5–10 chiếc điều hòa, giúp hạ nhiệt độ mặt đường bên dưới tới 10–15°C vào những ngày nắng đỉnh điểm.',
  'Các cây xanh kết nối với nhau qua "mạng Internet ngầm" từ nấm rễ dưới lòng đất để chia sẻ nước và dưỡng chất cho những cây non yếu xung quanh.',
  'Cây xanh Hà Nội cũng biết "ngủ" bằng cách hạ thấp cành lá vài centimet mỗi đêm để nghỉ ngơi và tái tạo năng lượng cho ngày mới.',
  'Hồ Tây và Hoàn Kiếm là "máy điều hòa khổng lồ" của Thủ đô nhờ khả năng giữ nhiệt chậm của mặt nước, vì vậy luôn mát hơn phố bê tông 2–3°C vào trưa hè và ấm áp hơn vào đêm đông.',
  'Khi gió mùa về, cây bàng Hà Nội tự nhuộm đỏ lá trước khi rụng để dồn nhựa sống vào thân.',
  '15 phút đứng dưới tán cây có thể giúp giảm ngay căng thẳng nhờ ánh sáng lọc qua tán lá kích thích não bộ tiết serotonin.',
  'Khi bị sâu tấn công, lá xà cừ hay bàng có thể tiết mùi hương để gọi ong và bọ rùa đến diệt sâu hại.',
  'Bề mặt lá của cây sấu và xà cừ giữ lại lượng bụi mịn gấp đôi nhiều loài cây khác và tự làm sạch hoàn toàn sau mỗi cơn mưa rào.',
]

export function pickRandomFact(exclude?: string, rng: () => number = Math.random): string {
  const pool = exclude ? FUN_FACTS.filter((fact) => fact !== exclude) : FUN_FACTS
  const candidates = pool.length > 0 ? pool : FUN_FACTS
  return candidates[Math.floor(rng() * candidates.length)]
}
