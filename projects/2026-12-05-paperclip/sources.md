# Nguồn: Shorts "Paperclip – quản lý đội nhân viên AI"

Tra cứu ngày 05/12/2026. Nguồn chính là trang của chính dự án; bài viết bên thứ ba chỉ dùng để đối chiếu.

| Đoạn kịch bản | Thông tin | Nguồn |
|---|---|---|
| Mở bài, định nghĩa | "The app people use to manage AI agents for work"; "Open-source orchestration for teams of AI agents" | [README – paperclipai/paperclip](https://github.com/paperclipai/paperclip) |
| Ví von nhân viên/công ty | "If OpenClaw is an *employee*, Paperclip is the *company*." | README |
| Vấn đề giải quyết | Bảng "Problems Paperclip solves": mất dấu nhiều tab Claude Code, chi phí token vượt kiểm soát, phải tự kích hoạt lại việc định kỳ, phải canh chừng agent | README |
| Sơ đồ tổ chức | "Bring Your Own Agent: Any agent, any runtime, one org chart"; làm việc với OpenClaw, Claude Code, Codex, Cursor, Gemini CLI, OpenCode… | README |
| Mục tiêu | "Goal Alignment: Link tasks and projects to your organization goals." | README |
| Nhịp tim | "Heartbeats: Agents wake for assigned work, follow-up messages, or configured schedules." | README |
| Ngân sách | Ngân sách theo công ty/agent/dự án, cảnh báo ngưỡng, tạm dừng khi chạm giới hạn | README (Cost Control) |
| Bước duyệt | Governance: các bước review và approval | README |
| Ví dụ minh họa | Ví dụ *do kịch bản tự dựng* để minh họa các tính năng có thật: mục tiêu (Goal Alignment), luồng nhiệm vụ (Task Threads), nhịp tim, bước duyệt (Governance), ngân sách | README (các mục tính năng) |
| Ghi lại hoạt động | Hệ thống "Activity & Events" trong sơ đồ kiến trúc | README (Architecture) |
| Tích hợp | Apps & Connections: GitHub, Notion, Railway, MCP server riêng | README |
| Chạy trên đám mây | "Cloud/Sandbox agents" (đã ra mắt); nhà cung cấp hộp cát: e2b, Cloudflare, Daytona, Modal… | README (Roadmap, Sandbox) |
| Lịch, đội dựng sẵn | Scheduled Routines; Ready-Made Teams | README |
| Nhiều tổ chức | "Multi-Organization: One deployment, many organizations." | README |
| Điện thoại | Mobile Ready | README |
| Không chỉ lập trình | "Not only for code review": nghiên cứu, vận hành, nội dung… | README (FAQ) |
| Cài đặt | `npx paperclipai@latest onboard --yes`; chạy cục bộ, giao diện tại `localhost:3100`, Postgres nhúng | README; [paperclip.ing](https://paperclip.ing/) |
| Giấy phép, độ phổ biến | MIT (© 2026 Paperclip Labs, Inc.); ~119,6 nghìn sao, ~19,9 nghìn fork (xem 05/12/2026); bản mới nhất v2026.1202.0 (02/12/2026) | README, [Releases](https://github.com/paperclipai/paperclip/releases) |
| Đóng góp mã | "We've merged over 2,700 pull requests" | README (FAQ) |
| Hạn chế | "No agents installed automatically"; Agent Chat là thử nghiệm, Memory/Knowledge đang làm (🟡) | [paperclip.ing](https://paperclip.ing/); README (Roadmap) |
| Dữ liệu sử dụng | Telemetry bật mặc định; tắt bằng `PAPERCLIP_TELEMETRY_DISABLED=1` hoặc `DO_NOT_TRACK=1` | README |

Đối chiếu bên thứ ba: [MindStudio](https://www.mindstudio.ai/blog/what-is-paperclip-zero-human-ai-company-framework), [DEV Community](https://dev.to/arshkharbanda2010/paperclip-the-open-source-platform-that-lets-you-run-a-company-with-ai-agents-i7b), [Best of JS](https://bestofjs.org/projects/paperclip).

## Chỗ mâu thuẫn / cần thận trọng và cách xử lý

- **Số sao GitHub** khác nhau giữa các nguồn (43 nghìn, 28 nghìn, 79 nghìn…) vì chụp ở các thời điểm khác nhau → dùng số trên trang GitHub ngày 05/12/2026 (~119,6 nghìn), nói "gần 120 nghìn" kèm mốc thời gian.
- Một bài bên thứ ba nói Paperclip "xây trên Claude Code" → sai so với README (hỗ trợ nhiều loại agent) → không dùng.
- Khẩu hiệu "zero-human company" của một số bài viết chỉ là mục tiêu thiết kế → không dùng; kịch bản nhấn mạnh có bước duyệt của con người.
- "OpenClaw" trong câu ví von gốc được đổi thành "mỗi agent AI" để người xem không cần biết OpenClaw là gì.
- **Ví dụ "ra mắt sản phẩm mới"** là tình huống giả định, không phải trường hợp thật của dự án → kịch bản mở bằng "Hãy hình dung một ví dụ".
- README không ghi trạng thái alpha/beta → không nói dự án "đang thử nghiệm", chỉ nói một số tính năng đang phát triển.
