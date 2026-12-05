# Nguồn: Shorts "REA – cho AI dịch ngược mọi thứ"

Tra cứu ngày 05/12/2026. Repo: [github.com/morluto/rea](https://github.com/morluto/rea) (tạo 14/04/2026, commit mới nhất 05/12/2026, bản npm mới nhất `rea-agents-7.0.0` ngày 30/11/2026).

| Đoạn kịch bản | Thông tin | Nguồn |
|---|---|---|
| Mở bài | "See a feature you like. Understand how it works, down to the binary level." Tên đầy đủ: REA: Reverse Engineer Anything | [README](https://github.com/morluto/rea#readme) |
| REA là gì | Mã nguồn mở, giấy phép MIT, miễn phí; người dùng tự trả tiền model của trợ lý AI | [README – License](https://github.com/morluto/rea#license); [FAQ "Is REA free?"](https://rea.tools/faq/) |
| Kết nối trợ lý AI | Kết nối qua MCP; setup hỗ trợ Claude Code, Codex, Cursor, Gemini CLI, Windsurf, GitHub Copilot… | [installation.md – Supported agents](https://github.com/morluto/rea/blob/main/docs/getting-started/installation.md#supported-agents) |
| Cách hoạt động | Hỏi → REA mở ứng dụng bằng Hopper/Ghidra/IDA, tìm mã đứng sau tính năng → agent đọc bằng chứng → giải thích hoặc dựng lại | [README – How REA works](https://github.com/morluto/rea#how-rea-works) |
| Ưu điểm 1 | Native binaries, JavaScript/Electron, website, .NET, Android, firmware, gói và tài nguyên | [README – What you can analyze](https://github.com/morluto/rea#current-status); [supported-targets.md](https://github.com/morluto/rea/blob/main/docs/reference/supported-targets.md) |
| Ưu điểm 2 | "Its answers say where each finding came from and what it could not check" | [FAQ](https://rea.tools/faq/); README: "results include the evidence and limitations" |
| Ưu điểm 3 | "Analysis runs on your computer" / "REA analyzes targets on your machine" | [README](https://github.com/morluto/rea#what-rea-does); [FAQ "Does REA upload my app?"](https://rea.tools/faq/) |
| Ưu điểm 4 | `npx rea-agents setup`; FAQ liệt kê 14 trợ lý, tài liệu cài đặt liệt kê 19 client | [README – Get started](https://github.com/morluto/rea#get-started); [installation.md](https://github.com/morluto/rea/blob/main/docs/getting-started/installation.md#supported-agents) |
| Tại sao dùng | So với MCP chỉ nối một công cụ: "REA gives your agent one set of tools for native apps…, JavaScript and Electron apps, websites, Android apps and .NET" | [FAQ](https://rea.tools/faq/) |
| Ví dụ khủng long | "the speed starts at 6 and grows by 0.001 each update while it is below 13" | [README – Showcases](https://github.com/morluto/rea#showcases); [rea.tools/examples/dino-lab](https://rea.tools/examples/dino-lab/) |
| Lượt tải | `rea-agents`: 1.410.153 lượt tải từ 04/11 đến 03/12/2026 | [npm API](https://api.npmjs.org/downloads/point/last-month/rea-agents) |
| Khi nào dùng | Nghiên cứu bảo mật, phân tích mã độc, nghiên cứu lỗ hổng, CTF, giáo dục, tương thích, bảo tồn phần mềm, gỡ lỗi/kiểm tra phần mềm mình sở hữu hoặc được phép | [DISCLAIMER.md](https://github.com/morluto/rea/blob/main/DISCLAIMER.md); showcase CTF, Notion, Aegis trong README |
| Lưu ý | Không khôi phục mã nguồn gốc ("Compiled apps don't contain their original source code"); kết quả có thể sai, cần kiểm chứng; không hỗ trợ bẻ khóa DRM/bản quyền, cheat game, sao chép phần mềm độc quyền | [FAQ](https://rea.tools/faq/); [DISCLAIMER.md](https://github.com/morluto/rea/blob/main/DISCLAIMER.md) |

## Chỗ cần thận trọng và cách xử lý

- **"Không tải ứng dụng lên đâu cả"**: FAQ ghi IDA Free dùng bộ dịch ngược chạy trên đám mây Hex-Rays, và kết quả gửi cho model AI theo chính sách của nhà cung cấp → chỉ nói "phân tích chạy ngay trên máy của bạn".
- **"Miễn phí"**: REA miễn phí, nhưng IDA Pro/Hopper bản quyền là trả phí (Ghidra miễn phí) và người dùng trả tiền model AI → chỉ nói REA miễn phí.
- **Số trợ lý AI hỗ trợ**: FAQ nói 14, tài liệu cài đặt liệt kê 19 → nói "hơn chục".
- **Số sao GitHub**: API trả về 489.842 sao, 118.375 fork cho một repo mới tạo 04/2026 — cao bất thường, không kiểm chứng được độ thật → **không đưa vào kịch bản**, dùng số lượt tải npm thay thế.
- **Ví dụ khủng long**: tốc độ tăng 0,001 mỗi lần cập nhật khi còn dưới 13 → nói "bắt đầu từ 6 và tăng dần đến 13".
- **"Khi nào nên dùng"**: dự án không có danh sách riêng → tổng hợp từ mục "Responsible use" trong DISCLAIMER.md và các showcase.
