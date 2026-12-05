# Nguồn: "Ponytail – để AI viết ít mã hơn"

Tra cứu ngày 05/12/2026. Nguồn chính là kho chính thức [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) (MIT, tạo 12/06/2026, bản mới nhất v5.3.3 ngày 29/10/2026).

| Đoạn kịch bản | Thông tin | Nguồn |
|---|---|---|
| Mở bài | Ô chọn ngày: không có Ponytail 335 dòng (cài thư viện hoặc tự dựng lịch), có Ponytail 5 chỉ 10 dòng | README, mục *Before / after* |
| Mở bài | Hơn 200 nghìn sao (205.012 sao, 11.792 fork lúc tra cứu) | GitHub API, 05/12/2026 |
| Giới thiệu | "Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote." | Mô tả repo + README |
| Giới thiệu | Chạy với Claude Code, Codex, Cursor… (huy hiệu "works with 20 agents") | README, mục *Install* + [INSTALL.md](https://github.com/DietrichGebert/ponytail/blob/main/INSTALL.md) |
| Vì sao cần | AI không có skill cài thư viện hoặc dựng cả cuốn lịch | README, mục *Before / after* |
| Chiếc thang | Đọc mã trước → cần tồn tại không → có sẵn trong dự án → thư viện chuẩn → tính năng nền tảng → thư viện đã cài → một dòng → tối thiểu + 1 test nhỏ | README, mục *How it works*; [skills/ponytail/SKILL.md](https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail/SKILL.md) |
| Số liệu | −53% mã, −41% thời gian, −26% chi phí, −45% token; 98% logic rủi ro có test (không dùng: 68%). Đo trong Claude Code, 39 bài, Opus 5.5, 5 lần chạy mỗi bài | README, mục *Numbers*; [benchmarks/results/2026-10-07-agentic.md](https://github.com/DietrichGebert/ponytail/blob/main/benchmarks/results/2026-10-07-agentic.md) |
| Không cắt | Kiểm tra đầu vào ở ranh giới tin cậy, xử lý lỗi chống mất dữ liệu, bảo mật, khả năng tiếp cận | README + SKILL.md ("Never cut") |
| Lệnh | `/ponytail-review` (duyệt mã, đọc cả mã bị ảnh hưởng), `/ponytail-audit` (rà cả repo, xếp hạng việc cần sửa) | README, mục *Commands* |
| Khi nào dùng | Mọi việc lập trình (viết, sửa, refactor, review, chọn thư viện); khi than phiền over-engineering/bloat | SKILL.md (phần `description`) |
| Ba mức | lite: làm đúng yêu cầu, gợi ý cách nhỏ hơn; full: mặc định; ultra: phản biện cả yêu cầu | SKILL.md, mục *Levels* |
| Lưu ý cài đặt | Chỉ cài từ `DietrichGebert/ponytail` hoặc npm `@dietrichgebert/ponytail`; bản thật không bao giờ kèm `.exe`/`.dll` | README, mục *Install* |

## Chỗ cần thận trọng và cách xử lý

- **Số liệu do tác giả tự đo** (không có kiểm chứng độc lập) → nói rõ "theo đo đạc của chính tác giả".
- **Bảo mật**: benchmark ghi cả ba nhánh ngang nhau trên 6 bài bảo mật ("less code did not cost correctness or safety. It did not add any either") → kịch bản chỉ nói "không bị cắt bỏ", không nói Ponytail làm mã an toàn hơn.
- **335 → 10 dòng** là một ví dụ minh họa trong README, không phải mức trung bình → kịch bản kể như một ví dụ.
- **"Khi nào nên dùng"**: README không có mục riêng; bốn tình huống trong kịch bản tổng hợp từ phần `description` của SKILL.md, mục *Before / after* (tận dụng mã có sẵn), *Numbers* (chi phí/thời gian) và lệnh `/ponytail-review`.
- **"−41% thời gian"** nghĩa là tốn ít hơn 41% thời gian (không phải "nhanh hơn 41%"); **"−45% tokens"** là token đầu ra (benchmark ghi "Output tokens") → kịch bản nói đúng hai ý này.
- **Bài kiểm thử** chỉ bắt buộc khi có logic (nhánh, vòng lặp, bộ phân tích, tiền, bảo mật), không phải mọi thay đổi → kịch bản nói "nếu có logic".
- **Số sao** thay đổi liên tục → nói "hơn 200 nghìn".
