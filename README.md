# Tạo video motion graphics từ kịch bản

Kịch bản `.txt` → video MP4 1920×1080 + bản YouTube Shorts 1080×1920, có giọng đọc (VieNeuTTS), hình minh họa động và phụ đề tiếng Việt chạy chữ theo giọng đọc (kiểu karaoke).

## Làm một video mới

```powershell
npm run new -- ten-video          # 1. Tạo dự án, rồi dán kịch bản vào projects\<ngày>-ten-video\script.txt
                                  # 2. Mở Claude Code, nói "Chia cảnh cho dự án ten-video", đọc và duyệt scenes.json
npm run make -- ten-video         # 3. Tạo giọng + xuất video + thumbnail + bản Shorts
```

Hoặc chạy từng bước:

```powershell
npm run tts -- ten-video          # tạo giọng (có cache, chỉ tạo câu mới/đã sửa)
npm run preview -- ten-video      # xem trước trên trình duyệt
npm run render -- ten-video       # xuất video ngang
npm run thumb -- ten-video        # tạo thumbnail
npm run short -- ten-video        # xuất bản Shorts (thêm --preview để xem trước)
```

Kết quả trong `projects\<dự án>\out\`:

| File | Nội dung |
|---|---|
| `video.mp4`, `video.srt` | Video ngang và phụ đề riêng |
| `short.mp4` | Bản Shorts: không có intro, logo nhỏ ở đầu khung, phụ đề sát đáy (tối đa 3 phút) |
| `thumbnail.png`, `thumbnail-alt.png` | Thumbnail 1280×720 nền sáng / tối (để thử A/B trên YouTube) |
| `short-thumbnail.png`, `short-thumbnail-alt.png` | Thumbnail dọc 1080×1920 cho Shorts |

## Sửa sau khi xem

| Muốn sửa | Làm gì | Chạy lại |
|---|---|---|
| Lời đọc | `narration` trong `scenes.json` | `npm run make` (chỉ câu bị sửa mới tạo lại giọng) |
| Hình | `visual` trong `scenes.json` | `npm run make` (không tạo lại giọng) |
| Thumbnail | Mục `"thumbnail": { "title", "icon", "tag" }` trong `scenes.json` | `npm run thumb` |
| Giọng một video | `"voice": "Mai Anh"` trong `scenes.json` | `npm run make` |
| Giọng mặc định | `tts.voice` trong `config.json` | `npm run make` |
| Nền sáng / tối | `"theme"`: `kemjin-light` / `kemjin-dark` trong `config.json` | `npm run make` |
| Intro, outro, khẩu hiệu | Mục `brand` trong `config.json` (`"enabled": false` để tắt) | `npm run make` |
| Đọc sai tên tiếng Anh, viết tắt | Thêm vào `abbreviations` trong `config.json`, vd `"Gemini": "Giê mi nai"`. `npm run tts` liệt kê từ chưa có phiên âm trong dòng CẢNH BÁO | `npm run make` |

## Logo và ảnh kênh

```powershell
npm run logo       # sinh lại SVG trong assets\logo\ (xem trước: assets\logo\preview.html)
npm run logo:png   # xuất PNG cho YouTube và Facebook vào assets\logo\png\
```

- **YouTube**: ảnh đại diện 800×800, ảnh bìa 2560×1440, watermark 150×150 nền trong suốt.
- **Facebook**: ảnh đại diện 1080×1080, ảnh bìa 1702×630 (gấp đôi chuẩn 851×315).

Khẩu hiệu trên ảnh bìa lấy từ `brand.tagline` trong `config.json`.

## Tiện ích

- Tra icon: `npm run icons -- coffee sleep phone`
- Kiểu cảnh có sẵn: `title` · `icon` · `bullets` · `steps` · `stat` · `compare` · `quote` · `chart` (chi tiết trong `CLAUDE.md`).
