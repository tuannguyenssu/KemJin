# Nguồn: Rust – ưu điểm và vì sao các công ty lớn chuyển sang

Tra cứu ngày 05/12/2026.

| Đoạn kịch bản | Thông tin | Nguồn (ngày đăng) |
|---|---|---|
| Mở bài, Vấn đề | ~70% lỗ hổng Microsoft cấp mã CVE mỗi năm là lỗi an toàn bộ nhớ, giữ ổn định hơn 10 năm | [MSRC – A proactive approach to more secure code](https://msrc.microsoft.com/blog/2019/07/a-proactive-approach-to-more-secure-code) (07/2019); Mark Russinovich nhắc lại "~70% CVE của Windows là lỗi bộ nhớ" tại RustConf 2025: [The New Stack](https://thenewstack.io/microsofts-rust-bet-from-blue-screens-to-safer-code/) (09/2025) |
| Vấn đề | C/C++ giao quyền quản lý bộ nhớ cho lập trình viên; các lỗi kiểu use-after-free, double free, đọc tràn bộ đệm | [MSRC – We need a safer systems programming language](https://msrc.microsoft.com/blog/2019/07/we-need-a-safer-systems-programming-language) (07/2019) |
| Ưu điểm 1–3 | Quyền sở hữu/mượn kiểm tra lúc biên dịch, không có bộ thu gom rác, chặn tranh chấp dữ liệu | [MSRC – Why Rust for safe systems programming](https://msrc.microsoft.com/blog/2019/07/why-rust-for-safe-systems-programming) (07/2019); [AWS – Firecracker](https://aws.amazon.com/blogs/aws/firecracker-lightweight-virtualization-for-serverless-computing) ("guarantees thread safety") |
| Ưu điểm 4 | Rust "được ngưỡng mộ nhất" 2025: 72% | [Stack Overflow Developer Survey 2025](https://survey.stackoverflow.co/2025/technology/) |
| Google | Tháng 11/2025: lỗi bộ nhớ lần đầu dưới 20% tổng lỗ hổng Android; mật độ lỗ hổng bộ nhớ giảm ~1000 lần so với C/C++; thời gian duyệt mã ít hơn ~25%; tỷ lệ rút lại (rollback) thấp hơn ~4 lần với thay đổi vừa và lớn | [Google – Rust in Android: move fast and fix things](https://blog.google/security/rust-in-android-move-fast-fix-things/) (13/11/2025) |
| Microsoft | Rust trong nhân Windows 11 (từ 2023, có trong 24H2); Hyper-V, Azure Boost, SymCrypt…; 2022 Russinovich kêu gọi ngừng bắt đầu dự án mới bằng C/C++ | [InfoQ](https://www.infoq.com/news/2025/05/microsoft-cto-rust-commitment) (05/2025); [ITPro](https://www.itpro.com/uk/development/programming-languages/369115/microsoft-azure-cto-hails-most-loved-rust-as-the-successor-c-plus-plus) (2022); [Neowin](https://www.neowin.net/news/microsoft-delivers-on-its-promise-rust-has-arrived-in-the-windows-11-kernel/) |
| Amazon | Firecracker viết bằng Rust, là nền chạy AWS Lambda (và Fargate) | [AWS News Blog](https://aws.amazon.com/blogs/aws/firecracker-lightweight-virtualization-for-serverless-computing) (11/2018) |
| Cloudflare | Pingora (Rust) thay NGINX; dùng ít hơn ~70% CPU, ~67% bộ nhớ với cùng lưu lượng | [Cloudflare – How we built Pingora](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/) (09/2022) |
| Linux | Hội nghị Maintainers Summit 12/2025: Rust trong nhân không còn là thử nghiệm; bản vá "rust: conclude the Rust experiment" (13/12/2025) | [LWN](https://lwn.net/Articles/1049831/) (12/2025); [LKML](https://lkml.iu.edu/2512.1/04944.html) |
| Chính phủ | CISA + FBI khuyến nghị nhà sản xuất công bố lộ trình an toàn bộ nhớ trước 01/01/2026 | [TechRepublic](https://techrepublic.com/article/cisa-fbi-memory-safety-recommendations) (10/2024); [CISA – The Case for Memory Safe Roadmaps](https://www.cisa.gov/case-memory-safe-roadmaps) (12/2023) |
| Hạn chế | Microsoft không viết lại Windows bằng Rust; dòng "loại bỏ C/C++ trước 2030" chỉ là mục tiêu dự án nghiên cứu của một kỹ sư | [InfoWorld](https://www.infoworld.com/article/4111553/microsoft-is-not-rewriting-windows-in-rust.html) (12/2025); [The Register](https://www.theregister.com/2025/12/24/microsoft_rust_codebase_migration) (24/12/2025) |

## Chỗ nguồn mâu thuẫn / cần thận trọng và cách xử lý

- **Số 70% của Microsoft** là thống kê 2019 (MSRC). Russinovich nhắc lại con số xấp xỉ năm 2025 → kịch bản nói "khoảng 70%", không gắn năm.
- **Stack Overflow 2026**: Rust được ngưỡng mộ 67,4% nhưng *không* đứng đầu tuyệt đối (Elm 94,1%, Odin 82,4% với mẫu rất nhỏ). → Kịch bản dùng số liệu **2025** (72%, đứng đầu), ghi rõ năm. Báo chí cũng không thống nhất Rust đứng đầu 9 hay 10 năm liền → không nêu số năm.
- **"1000 lần"** của Google: mật độ của Rust (0,2 lỗ hổng/triệu dòng) ước lượng từ ~5 triệu dòng và chỉ 1 lỗ hổng tiềm năng (đã sửa trước phát hành) → kịch bản nói "khoảng", "theo Google".
- **Rollback ~4 lần** chỉ áp dụng cho thay đổi vừa và lớn → kịch bản ghi "với các thay đổi lớn".
- **Cloudflare 70%/67%**: chính Cloudflare cho rằng phần lớn mức tiết kiệm nhờ *kiến trúc mới* (chia sẻ kết nối giữa các luồng), không chỉ nhờ Rust → kịch bản nói "hệ thống mới viết bằng Rust", không khẳng định Rust nhanh hơn C 70%.
- **Hạn chót 01/01/2026** là *khuyến nghị*, không phải luật bắt buộc; một nguồn khác nói năm 2025 → dùng ngày của văn bản CISA/FBI.
- **Microsoft "loại bỏ C/C++ trước 2030"** (Galen Hunt, 12/2025) đã được đính chính → **không** đưa vào kịch bản như sự thật.
- Kịch bản lược bớt tên riêng tiếng Anh (Pingora, Hyper-V, Lambda, Russinovich) để giảm phiên âm.
