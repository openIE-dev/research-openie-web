---
title: "Theo Đuổi AGI Giải Quyết Bài Toán Ba Vật Thể trong Điện Toán"
deck: "Các hệ thống điện toán thường gặp sự cố nhất tại những điểm chuyển giao giữa người đặc tả, người chế tạo và người sử dụng chúng. Việc kiểm tra mọi giả định tại mọi điểm chuyển giao mang lại một chồng tầng trong đó bản sửa lỗi ở tầng nào sẽ đứng yên và giữ nguyên hiệu lực tại đúng tầng đó."
lang: "vi"
source: "three-body"
complete: false
---

<div id="the-pursuit-of-agi-resolves-the-three-body-problem-in-computing" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Tóm tắt

Những thất bại kỹ thuật quy mô lớn thường bắt đầu ngay tại nơi một nhóm bàn giao công việc cho nhóm khác mà một giả định ngầm không bao giờ được viết ra thành lời. Bài báo này định nghĩa chính xác các điểm chuyển giao đó, chỉ rõ khi nào việc kiểm tra chúng giúp hệ thống đạt trạng thái ổn định, và đưa ra các phép kiểm nghiệm có thể chứng minh luận điểm này là sai.

**Giải thích dễ hiểu**

1. Phần lớn các sự cố máy tính nghiêm trọng xảy ra tại khâu bàn giao giữa các đội ngũ hoặc các bộ phận, chứ không phải ngay bên trong từng bộ phận riêng lẻ.
2. Nguyên nhân thường là một phỏng đoán không ai ghi chép lại, chẳng hạn một con số đang được tính theo đơn vị đo nào.
3. Nếu mọi phỏng đoán như vậy đều được viết ra tường minh và được máy kiểm tra tự động, một bản sửa lỗi thực hiện ở một nơi sẽ giữ nguyên tác dụng tại đó và không làm hỏng bất cứ tầng nào nằm phía trên nó.
