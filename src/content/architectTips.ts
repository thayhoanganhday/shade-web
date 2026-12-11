export interface ArchitectTip {
  id: string
  title: string
  content: string
}

export const ARCHITECT_TIPS: ArchitectTip[] = [
  {
    id: 'public-infrastructure',
    title: 'Tận dụng hạ tầng công cộng có sẵn chỗ ngồi và bóng râm',
    content:
      'Ưu tiên những khoảng nghỉ có sẵn ghế đá, thành bồn cây cao, mái hiên rộng hoặc sảnh chờ công cộng thông thoáng. Những vị trí này vừa giúp người lao động có chỗ ngả lưng, thả lỏng cơ thể hợp lý mà không cản trở lối đi bộ, vừa tận dụng được lớp che chắn tự nhiên trước nắng gắt hay gió lạnh bất chợt.',
  },
  {
    id: 'residential-area',
    title: 'Nằm gần khu dân cư có nhịp sống ổn định',
    content:
      'Một điểm dừng chân lý tưởng nên tọa lạc gần các khu tập thể, ngõ dân cư hoặc dãy phố sinh hoạt thường nhật. Không khí của cộng đồng xung quanh giúp không gian luôn có sự quan sát lẫn nhau, tạo cảm giác an tâm và sẵn sàng nhận được sự hỗ trợ kịp thời nếu chẳng may xảy ra sự cố sức khỏe hay hỏng hóc phương tiện.',
  },
  {
    id: 'market-convenience',
    title: 'Gần chợ truyền thống hoặc cửa hàng tiện lợi',
    content:
      'Lựa chọn vị trí liền kề chợ dân sinh, tiệm tạp hóa hoặc cửa hàng tiện lợi giúp người lao động dễ dàng tiếp cận nước uống, đồ ăn nhẹ, nhà vệ sinh công cộng hoặc nơi trú tạm an toàn khi thời tiết chuyển biến xấu đột ngột.',
  },
  {
    id: 'evening-lighting',
    title: 'Đảm bảo ánh sáng đầy đủ vào buổi tối',
    content:
      'Với những ca làm việc kéo dài đến tối muộn hoặc sáng sớm, điểm dừng chân bắt buộc phải nằm trong vùng phủ sáng của đèn đường hoặc đèn hiên nhà dân. Nếu không có sẵn, hãy trang bị thêm thiết bị chiếu sáng để điểm dừng chân luôn an toàn kể cả khi trời tối nhé!',
  },
  {
    id: 'avoid-highways',
    title: 'Tránh xa đường vành đai, trục đường lớn và công trường thi công',
    content:
      'Hạn chế xây dựng điểm dừng nghỉ sát mép các tuyến đường vành đai, quốc lộ có xe trọng tải lớn chạy tốc độ cao hoặc khu vực đang rào chắn thi công. Đây là những nơi tiềm ẩn nguy cơ tai nạn giao thông, có tiếng ồn lớn, đồng thời có mật độ bụi mịn và lượng khói xe cao.',
  },
  {
    id: 'protect-roots',
    title: 'Tránh tác động khu vực rễ cây',
    content:
      'Không dắt hoặc dựng xe máy trực tiếp lên bề mặt đất trần trong bồn cây; chỉ dựng xe ở phần vỉa hè lát gạch bên ngoài. Đồng thời không đổ chất lỏng và rác thải vào gốc cây như trà thừa, nước đá, cà phê, nước rửa tay, hay thức ăn thừa vào bồn cây.',
  },
  {
    id: 'protect-bark',
    title: 'Bảo vệ vỏ cây và thân cây',
    content:
      'Không dùng đinh, dây thép, dây dù thít chặt vào thân hoặc cành thấp để treo đồ đạc, mũ bảo hiểm, túi hàng hay mắc võng.',
  },
]

export function pickRandomTip(excludeId?: string, rng: () => number = Math.random): ArchitectTip {
  const pool = excludeId ? ARCHITECT_TIPS.filter((tip) => tip.id !== excludeId) : ARCHITECT_TIPS
  const candidates = pool.length > 0 ? pool : ARCHITECT_TIPS
  const index = Math.min(candidates.length - 1, Math.floor(rng() * candidates.length))
  return candidates[index]
}
