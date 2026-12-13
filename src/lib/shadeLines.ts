export function shadeLine(leaves: number, temperature: number = 28): string {
  if (temperature >= 25) {
    if (leaves <= 0) return 'Trời nắng quá… mình chẳng còn chiếc lá nào để che nắng cho ai cả.'
    if (leaves <= 5)
      return `Mình có ${leaves} lá rồi! Nhưng vẫn cần thêm lá để che nắng cho các bác shipper ngoài kia.`
    if (leaves <= 11)
      return `Tán mình đang dày dần lên với ${leaves} lá. Cùng chơi thêm để mình che nắng cho cả góc phố nhé!`
    return 'Cảm ơn bạn! Tán mình đã xanh kín rồi, đủ sức che nắng cho những người làm việc ngoài trời.'
  }

  if (leaves <= 0) return 'Trời dịu mát rồi nhưng gió bụi vẫn nhiều… mình chẳng còn chiếc lá nào để bảo vệ ai cả.'
  if (leaves <= 5)
    return `Mình có ${leaves} lá rồi! Nhưng vẫn cần thêm lá để bảo vệ các bác shipper ngoài kia.`
  if (leaves <= 11)
    return `Tán mình đang dày dần lên với ${leaves} lá. Cùng chơi thêm để mình bảo vệ cả góc phố nhé!`
  return 'Cảm ơn bạn! Tán mình đã xanh kín rồi, đủ sức bảo vệ những người làm việc ngoài trời.'
}
