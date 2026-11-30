import type { Question } from '../types'

// Chép nguyên văn từ spec §7. correctIndex: A=0, B=1, C=2, D=3.
export const QUESTIONS: Question[] = [
  {
    id: 'q01',
    prompt: 'Trời nắng gắt kéo dài, nên tưới cây vào lúc nào?',
    options: ['11–13 giờ trưa', 'Sáng sớm hoặc chiều mát', 'Lúc nắng gắt nhất để hạ nhiệt cho cây', 'Chỉ khi lá đã rụng'],
    correctIndex: 1,
    explanation:
      'Buổi trưa nước bốc hơi rất nhanh và đất đang nóng; tưới sáng sớm hoặc chiều mát giúp rễ hút được nhiều nước hơn.',
  },
  {
    id: 'q02',
    prompt: 'Sau nhiều ngày nắng nóng, mép lá khô và chuyển nâu là dấu hiệu gì?',
    options: ['Cây sắp ra hoa', 'Cây bị bón thừa phân', 'Lá bị cháy do nóng và thiếu nước', 'Cây đang lớn nhanh'],
    correctIndex: 2,
    explanation: 'Nắng gắt gây sốc nhiệt và cháy lá: cây mất nước qua lá nhanh hơn lượng rễ hút lên.',
  },
  {
    id: 'q03',
    prompt: 'Vì sao ngập úng lâu ngày có thể làm cây chết?',
    options: [
      'Rễ thiếu oxy nên không hút được nước và dinh dưỡng',
      'Nước làm thân cây quá nặng',
      'Nước mưa chứa chất độc',
      'Cây hút quá nhiều dinh dưỡng',
    ],
    correctIndex: 0,
    explanation:
      'Đất ngập nước đẩy hết không khí ra; rễ "ngạt" nên không hút được nước và dinh dưỡng, cây phải dùng dần dự trữ và dễ chết.',
  },
  {
    id: 'q04',
    prompt: 'Phủ rơm, lá khô quanh gốc cây có tác dụng gì khi trời nóng?',
    options: ['Đuổi chim', 'Giữ ẩm và giảm nhiệt độ cho đất', 'Làm cây ra quả sớm', 'Không có tác dụng gì'],
    correctIndex: 1,
    explanation: 'Lớp phủ gốc che đất khỏi nắng trực tiếp, giảm bốc hơi nước và giữ rễ mát hơn.',
  },
  {
    id: 'q05',
    prompt: 'Trước mùa mưa bão, việc nào giúp cây xanh đường phố ít bị gãy đổ?',
    options: [
      'Tưới thật nhiều nước',
      'Bón thêm phân',
      'Quấn đèn trang trí quanh thân',
      'Cắt tỉa cành khô, cành sâu bệnh và tán quá dày',
    ],
    correctIndex: 3,
    explanation: 'Tán gọn giảm sức cản gió; cành khô, sâu bệnh là những cành dễ gãy rơi nhất khi có bão.',
  },
  {
    id: 'q06',
    prompt: 'Cây xanh làm mát không khí thành phố bằng cách nào?',
    options: ['Tạo bóng râm và thoát hơi nước qua lá', 'Hút nhiệt xuống rễ', 'Tỏa khí lạnh từ thân', 'Chặn hoàn toàn gió'],
    correctIndex: 0,
    explanation:
      'Bóng cây che nắng cho mặt đường, còn hơi nước thoát qua lá lấy đi nhiệt — giống như mồ hôi làm mát cơ thể.',
  },
  {
    id: 'q07',
    prompt: 'Cây xanh hấp thụ khí nào khi quang hợp, góp phần giảm biến đổi khí hậu?',
    options: ['Oxy (O₂)', 'Carbon dioxide (CO₂)', 'Nitơ (N₂)', 'Hydro (H₂)'],
    correctIndex: 1,
    explanation: 'Cây lấy CO₂ — khí nhà kính chính — để tạo chất hữu cơ và thải ra oxy.',
  },
  {
    id: 'q08',
    prompt: 'Sau bão, bạn thấy một cây lớn bị nghiêng, bật gốc một phần. Nên làm gì?',
    options: [
      'Đứng trú mưa dưới gốc cây',
      'Tự trèo lên chặt cành',
      'Tránh xa và báo cho chính quyền hoặc đơn vị quản lý cây xanh',
      'Dùng xe máy kéo cây thẳng lại',
    ],
    correctIndex: 2,
    explanation: 'Cây bật gốc có thể đổ bất cứ lúc nào; xử lý cần thiết bị và người có chuyên môn.',
  },
  {
    id: 'q09',
    prompt: 'Khi trời rét đậm, cách nào giúp bảo vệ cây non trồng trong chậu?',
    options: [
      'Đưa vào chỗ kín gió hoặc che chắn gió lạnh, tưới ít đi',
      'Tưới nhiều nước lạnh hơn',
      'Để ngoài trời cho quen gió',
      'Bón thật nhiều phân đạm',
    ],
    correctIndex: 0,
    explanation: 'Gió lạnh làm lá non bị tổn thương; khi lạnh cây hút ít nước, tưới nhiều dễ gây úng rễ.',
  },
  {
    id: 'q10',
    prompt: 'Cây héo rũ vào trưa nắng nhưng tươi lại vào chiều tối. Điều này cho thấy gì?',
    options: [
      'Cây đã chết',
      'Cây không cần nước',
      'Cây bị sâu đục thân',
      'Buổi trưa cây mất nước nhanh hơn lượng rễ hút lên, cần đủ nước',
    ],
    correctIndex: 3,
    explanation:
      'Héo tạm thời là cách cây giảm mất nước khi nóng; nếu kéo dài nhiều ngày cây sẽ suy yếu, nên cần giữ đất đủ ẩm.',
  },
  {
    id: 'q11',
    prompt: 'Cây mới trồng trong mùa nắng nóng cần gì nhất?',
    options: [
      'Tưới đủ nước đều đặn và che bớt nắng trong những tuần đầu',
      'Bón thật nhiều phân ngay',
      'Cắt bỏ hết lá',
      'Không cần chăm vì cây tự thích nghi',
    ],
    correctIndex: 0,
    explanation: 'Rễ cây mới trồng còn yếu, chưa hút đủ nước; nắng gắt dễ làm cây héo chết trước khi bén rễ.',
  },
  {
    id: 'q12',
    prompt: 'Bê tông, nhựa đường đổ kín sát gốc cây gây hại như thế nào?',
    options: ['Làm cây mọc quá nhanh', 'Nước và không khí khó thấm xuống rễ', 'Làm lá đổi màu đẹp hơn', 'Không ảnh hưởng gì'],
    correctIndex: 1,
    explanation: 'Rễ cần nước và không khí từ đất; gốc bị bịt kín khiến cây yếu, rễ nông và dễ đổ khi gió bão.',
  },
  {
    id: 'q13',
    prompt: 'Cây xanh giúp giảm bụi mịn trong không khí chủ yếu bằng cách nào?',
    options: ['Biến bụi thành nước', 'Đẩy bụi lên cao', 'Lá giữ lại bụi trên bề mặt', 'Rễ hút bụi từ không khí'],
    correctIndex: 2,
    explanation: 'Bề mặt lá (nhất là lá có lông, nhám) bám giữ hạt bụi; mưa sẽ rửa bụi xuống đất.',
  },
  {
    id: 'q14',
    prompt: 'Sau trận mưa lớn, chậu cây bị đọng nước. Nên làm gì?',
    options: [
      'Để yên cho cây uống dần',
      'Bón phân ngay',
      'Đổ bớt nước đọng và kiểm tra lỗ thoát nước của chậu',
      'Tưới thêm cho đều',
    ],
    correctIndex: 2,
    explanation: 'Nước đọng lâu làm rễ thối; chậu cần thoát nước tốt để rễ có không khí.',
  },
  {
    id: 'q15',
    prompt: 'Hành động nào giúp bảo vệ cây xanh trên phố?',
    options: [
      'Buộc xe hoặc dây phơi vào thân cây',
      'Không đóng đinh, treo biển quảng cáo lên thân cây',
      'Đổ nước rửa bát vào gốc cây',
      'Bẻ cành làm đồ trang trí',
    ],
    correctIndex: 1,
    explanation: 'Đinh và dây buộc làm rách vỏ, tạo vết thương cho nấm bệnh xâm nhập, cây yếu và dễ gãy.',
  },
]

export const QUESTION_IDS = QUESTIONS.map((q) => q.id)

export function getQuestion(id: string): Question | undefined {
  return QUESTIONS.find((q) => q.id === id)
}
