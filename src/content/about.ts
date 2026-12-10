export interface AboutSection {
  tag: string
  heading: string
  paragraphs: string[]
}

export const ABOUT_HERO = {
  title: 'Hành trình ươm mầm bóng mát',
  subtitle:
    'Chiến dịch Keep The SHADE kể câu chuyện về những tán cây đô thị, những người lao động mưu sinh giữa nắng gió Hà Nội, và cách mỗi hành động nhỏ của chúng ta giữ lại sự bình yên cho thành phố.',
}

export const ABOUT_SECTIONS: AboutSection[] = [
  {
    tag: '01 · Thực trạng',
    heading: 'Hà Nội đang nóng hơn, lạnh hơn, thất thường hơn.',
    paragraphs: [
      'Những mùa thời tiết ở Hà Nội dường như không còn giữ được nhịp điệu hiền hòa như trước. Những đợt nắng nóng hầm hập kéo dài đến nghẹt thở, những cơn rét đậm ập đến bất chợt, cùng mưa bão, ngập úng và lớp bụi mịn dày đặc đang dần trở thành một phần quen thuộc của đời sống thường nhật.',
      'Trong bức tranh khí hậu ngày càng khắc nghiệt ấy, không phải ai cũng có một tấm áo choàng bảo vệ. Những người chịu tổn thương trực tiếp và nặng nề nhất chính là lực lượng lao động ngoài trời — những tài xế xe ôm công nghệ, anh chị shipper, cô chú bán hàng rong hay người quét dọn đường phố. Không có một mái hiên cố định để trú nắng hay tránh mưa, với họ, từng góc phố, từng tán cây ven đường chính là "mái nhà" tạm bợ duy nhất giữa giờ mưu sinh.',
    ],
  },
  {
    tag: '02 · Câu hỏi lớn',
    heading: 'Vì sao là cây?',
    paragraphs: [
      'Giữa những khối bê tông đang ngày một dày đặc, cây xanh không chỉ là mảng màu dịu mắt của đô thị. Mỗi tán cây là một "lá phổi" thầm lặng: hấp thụ khí CO₂, giữ lại lớp bụi mịn lơ lửng trong không khí, điều hòa vi khí hậu và hào phóng trao đi những khoảng râm mát quý giá cho người đi đường.',
      'Thế nhưng, chúng ta thường mặc định rằng cây xanh luôn mạnh mẽ và tự biết cách che chở cho con người, mà quên mất rằng chính cây cũng đang chật vật chống chọi với thời tiết cực đoan. Nắng gắt kéo dài khiến cây sốc nhiệt, cháy lá, héo rũ vì mất nước; trong khi những trận ngập úng đô thị lại làm đất bí chặt, khiến bộ rễ ngạt thở và cây có thể chết dần ngay trên chính vỉa hè quen thuộc. Khi cây kiệt sức, thành phố cũng mất đi lá chắn tự nhiên cuối cùng.',
    ],
  },
  {
    tag: '03 · Linh vật',
    heading: 'Gặp SHADE (Bóng).',
    paragraphs: [
      'Từ trăn trở đó, SHADE (Bóng) ra đời, không phải với hình ảnh một vị anh hùng vĩ đại, mà là một cái cây nhỏ bé đang nỗ lực vươn cành, khao khát có thêm thật nhiều chiếc lá xanh để kịp che bóng mát cho những người lao động xung quanh. SHADE là hiện thân cho mối liên kết hai chiều giữa con người và thiên nhiên: cây chỉ có thể tỏa bóng khi được thấu hiểu và bảo vệ đúng cách.',
    ],
  },
  {
    tag: '04 · Sứ mệnh',
    heading: 'Sứ mệnh của chúng mình.',
    paragraphs: [
      'Khi nhắc đến biến đổi khí hậu, người ta thường hình dung về những câu chuyện vĩ mô. Sứ mệnh của SHADE là kéo câu chuyện ấy trở về đúng với nhịp thở của Hà Nội: nằm ngay trên những con phố bạn đi qua mỗi sáng, gắn với giọt mồ hôi của những người lao động bạn lướt qua mỗi ngày, và hiện hữu trong chính cái nắng gắt hay cơn mưa bất chợt của hôm nay.',
      'Được khởi xướng bởi những người trẻ đang sống và học tập tại Hà Nội, chiến dịch không đặt tham vọng thay đổi thời tiết ngày một ngày hai. Thay vào đó, chúng mình mong muốn biến sự đồng cảm thành hành động thiết thực, bắt đầu từ việc giúp người trẻ và cộng đồng hiểu đúng về cách bảo vệ cây xanh đô thị, kết nối những điểm dừng chân râm mát cho người lao động ngoài trời, và cùng nhau giữ lại từng khoảng bóng râm bình yên cho thành phố.',
    ],
  },
]
