# Nguồn: Shorts "Rust – vì sao các ông lớn chuyển sang"

Tra cứu ngày 05/12/2026.

| Đoạn kịch bản | Thông tin | Nguồn (ngày đăng) |
|---|---|---|
| Mở bài | ~70% lỗ hổng Microsoft cấp mã CVE mỗi năm là lỗi an toàn bộ nhớ | [MSRC – A proactive approach to more secure code](https://msrc.microsoft.com/blog/2019/07/a-proactive-approach-to-more-secure-code) (07/2019); Russinovich nhắc lại ~70% tại RustConf: [The New Stack](https://thenewstack.io/microsofts-rust-bet-from-blue-screens-to-safer-code/) (09/2025) |
| Vấn đề | C/C++ giao quyền quản lý bộ nhớ cho lập trình viên; lỗi quên giải phóng, giải phóng hai lần, đọc tràn | [MSRC – We need a safer systems programming language](https://msrc.microsoft.com/blog/2019/07/we-need-a-safer-systems-programming-language) (07/2019) |
| 4 ưu điểm | Kiểm tra bộ nhớ khi biên dịch, không cần bộ thu gom rác, chặn tranh chấp dữ liệu, Cargo | [MSRC – Why Rust for safe systems programming](https://msrc.microsoft.com/blog/2019/07/why-rust-for-safe-systems-programming) (07/2019); [AWS – Firecracker](https://aws.amazon.com/blogs/aws/firecracker-lightweight-virtualization-for-serverless-computing) |
| Stack Overflow | 2025: Rust được ngưỡng mộ nhất, 72% | [Stack Overflow Developer Survey 2025](https://survey.stackoverflow.co/2025/technology/) |
| Google | 2025: lỗi bộ nhớ lần đầu < 20% lỗ hổng Android; mật độ lỗ hổng bộ nhớ ~1000 lần thấp hơn C/C++; thời gian duyệt mã ít hơn ~25% | [Google – Rust in Android: move fast and fix things](https://blog.google/security/rust-in-android-move-fast-fix-things/) (13/11/2025) |
| Microsoft | Rust trong nhân Windows 11 và nhiều thành phần Azure | [InfoQ](https://www.infoq.com/news/2025/05/microsoft-cto-rust-commitment) (05/2025); [Neowin](https://www.neowin.net/news/microsoft-delivers-on-its-promise-rust-has-arrived-in-the-windows-11-kernel/) |
| Amazon | Firecracker viết bằng Rust | [AWS News Blog](https://aws.amazon.com/blogs/aws/firecracker-lightweight-virtualization-for-serverless-computing) (11/2018) |
| Cloudflare | Hệ thống mới (Pingora, Rust) dùng ít hơn ~70% CPU, ~67% bộ nhớ so với hệ thống cũ | [Cloudflare – How we built Pingora](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/) (09/2022) |
| Linux | Maintainers Summit 12/2025: Rust trong nhân không còn là thử nghiệm | [LWN](https://lwn.net/Articles/1049831/) (12/2025); [LKML](https://lkml.iu.edu/2512.1/04944.html) |
| Chính phủ Mỹ | CISA + FBI khuyến nghị công bố lộ trình an toàn bộ nhớ trước 01/01/2026 | [TechRepublic](https://techrepublic.com/article/cisa-fbi-memory-safety-recommendations) (10/2024); [CISA](https://www.cisa.gov/case-memory-safe-roadmaps) (12/2023) |

## Chỗ cần thận trọng và cách xử lý

- **70% của Microsoft** là thống kê 2019, được nhắc lại năm 2025 → nói "khoảng", không gắn năm.
- **Stack Overflow 2026**: Rust 67,4%, không đứng đầu tuyệt đối → dùng số liệu 2025, ghi rõ năm.
- **"1000 lần"**: ước lượng từ ~5 triệu dòng Rust và 1 lỗ hổng tiềm năng → nói "khoảng", "theo Google".
- **Cloudflare**: phần lớn mức tiết kiệm nhờ kiến trúc mới → chỉ nói "hệ thống mới viết bằng Rust", không khẳng định Rust nhanh hơn C.
- **Hạn 01/01/2026** là khuyến nghị, không bắt buộc → dùng từ "khuyến nghị".
- **"Microsoft loại bỏ C/C++ trước 2030"** (12/2025) đã được đính chính → không đưa vào.
