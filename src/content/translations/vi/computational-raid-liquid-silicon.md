---
title: "RAID Tính toán cho Silicon Lỏng: Phân dải Sandbox theo Năng lực, Túc số Leo thang, Đại số Tuyến tính Mã hóa và Lựa chọn Cơ chế Nhiệt động trên Phần cứng Không đồng nhất"
deck: "Thay thế nhân bản năm chiều tĩnh và mua sắm theo đỉnh TOPS bằng thực thi khớp từng bit trực tiếp trên Apple ARM64, AMD Zen 5 và Intel x86_64, túc số Byzantine leo thang 3-lên-5, nhân ma trận mã hóa Lagrange, kiểm chứng Freivalds hạt giống bí mật sau cam kết và phân dải quy hoạch tuyến tính."
lang: "vi"
source: "computational-raid-liquid-silicon"
complete: false
---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Tóm tắt

Phần cứng thuộc quyền sở hữu của người nắm giữ; các sandbox `.liq` / `LIQB1` cô lập bằng năng lực là đơn vị lập lịch (*quyền tiếp cận tính toán là sản phẩm, hào độc quyền thì không*). Năm tải công việc tất định (`W1` đến `W4`) chạy trực tiếp trên ba hãng bán dẫn đối thủ (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395` và `Intel Core i9-13900H`, `reported_j`) tạo ra mã băm `SHA-256` và `BLAKE3` giống hệt `100%` từng bit đồng thời phơi bày sự đảo chiều hiệu suất năng lượng theo hình thái tải.

Qua `10,000` phép thử tiêm lỗi mỗi giả thuyết (`7 / 7 PASS`) cùng trình biên dịch chính sách 7 bước `#![no_std]` trong `ucb-silicon` v2.3.0: túc số leo thang `3-lên-5` giảm `72.89%` năng lượng không đồng nhất (`H0`), `GEMM` mã hóa trên `F_{2^61-1}` khôi phục cả `28 / 28` cặp lỗi Byzantine với `0.3006x`-`0.4004x` năng lượng năm chiều (`H1`), kiểm chứng `Freivalds` sau cam kết bắt gọn `10,000 / 10,000` giả mạo `ABFT` ở mức `1.0057x` năng lượng (`H2`), và phân dải `LP` tiết kiệm `45.02%` năng lượng cùng thông lượng cao gấp `2.535x` dưới thời hạn ngặt nghèo (`H3`; biên nhận [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)).
