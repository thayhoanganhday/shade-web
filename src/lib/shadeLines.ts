export function shadeLine(leaves: number): string {
  if (leaves <= 0) return 'Nắng quá… mình chẳng còn chiếc lá nào để che bóng cho ai cả.'
  if (leaves <= 5)
    return `Mình có ${leaves} lá rồi! Nhưng vẫn cần thêm lá để che nắng cho các bác shipper ngoài kia.`
  if (leaves <= 11)
    return `Tán mình đang dày dần lên với ${leaves} lá. Cùng chơi thêm để mình che được cả góc phố nhé!`
  return 'Cảm ơn bạn! Tán mình đã xanh kín rồi, đủ bóng mát cho những người làm việc ngoài trời.'
}
