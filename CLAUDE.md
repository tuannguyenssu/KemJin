# Dự án: Video motion graphics tự động (VieNeuTTS + Remotion)

Kịch bản `.txt` → `scenes.json` (Claude soạn, người dùng duyệt) → giọng đọc VieNeuTTS → video MP4 1920×1080 + bản YouTube Shorts 1080×1920, dựng bằng Remotion. **Không dùng ảnh**: mọi hình minh họa vẽ bằng code (icon Lucide, chữ động, biểu đồ…). Kênh: **KemJin News** (tin tức AI).

## Quy trình mỗi video

1. `npm run new -- ten-video` → `projects/YYYY-MM-DD-ten-video/script.txt`; người dùng dán kịch bản vào.
2. **Claude chia cảnh** → `scenes.json` (quy tắc bên dưới), rồi **dừng lại** để người dùng duyệt.
3. `npm run tts -- <dự án>` → `audio/*.wav`, `timeline.json`, `out/video.srt`
4. `npm run short -- <dự án>` → `out/short.mp4` (dựng khung dọc từ `timeline.json` của chính dự án đó; `--preview` để xem trước)
5. `npm run thumb -- <dự án>` → thumbnail ngang 1280×720 + dọc 1080×1920, mỗi loại nền sáng/tối (`-alt`)
6. *(chỉ khi người dùng yêu cầu)* `npm run preview -- <dự án>` (xem trước bản ngang) / `npm run render -- <dự án>` → `out/video.mp4`

**Ưu tiên bản Shorts:** sau TTS luôn làm bản Shorts trước. **Chỉ render video dài (`render`) khi người dùng yêu cầu**, và không dùng `npm run make -- <dự án>` (= bước 3 + render + thumb + short) nếu người dùng chưa yêu cầu video dài. Bản Shorts tối đa 180 giây (đã bỏ intro, còn outro ~7 giây).

**Shorts và video dài là hai dự án độc lập** khi kịch bản video dài vượt giới hạn Shorts: mỗi dự án có `script.txt`, `sources.md`, `scenes.json`, `audio/`, `timeline.json`, `out/` riêng; sửa dự án này không ảnh hưởng dự án kia. Dự án Shorts dùng `npm run short`, dự án video dài dùng `npm run render`. Đặt tên dự án Shorts = tên dự án dài + `-short` (vd `introduction-rust` ↔ `introduction-rust-short`).

Tên dự án viết tắt được (vd `demo-ngu-ngon`): ưu tiên dự án có tên (bỏ tiền tố ngày) khớp hoàn toàn, nếu không có thì lấy dự án mới nhất chứa chuỗi đó.
Intro logo (3 giây) và outro kêu gọi đăng ký được tự thêm (mục `brand` trong `config.json`), không khai báo trong scenes.json.

**Khi người dùng chỉ đưa chủ đề tin tức:** tìm và đọc nguồn gốc (ưu tiên báo lớn, trang chính thức, ghi ngày đăng) → viết `script.txt` (văn nói, câu ngắn; dự án Shorts ≤ ~2,5 phút để cả outro không quá 3 phút, video dài ~2–3 phút hoặc theo yêu cầu; ước lượng ~16 ký tự/giây sau chuẩn hóa) + `sources.md` (bảng *cảnh → thông tin → nguồn*, ghi chỗ nguồn mâu thuẫn và cách xử lý) → dừng lại để người dùng duyệt rồi mới chia cảnh.

## Quy tắc chia cảnh (scenes.json)

```json
{
  "title": "Tên video",
  "voice": "Thùy Dung",                                                         // tùy chọn, mặc định từ config.json
  "thumbnail": { "title": "AI *phá mã* Internet?", "icon": "globe-lock", "tag": "NÓNG" },  // tùy chọn, nên đề xuất sẵn
  "scenes": [ { "id": "s01", "narration": "Lời đọc…", "visual": { "type": "…" } } ]
}
```

- `narration`: **giữ nguyên lời kịch bản**, chỉ được tách/gộp đoạn. Mỗi cảnh 1–5 câu (~5–20 giây); mỗi câu kết thúc bằng `. ! ? …` (mỗi câu là 1 file âm thanh, dùng để căn thời gian).
- Cảnh đầu nên là `title`; cảnh cuối là `title` hoặc `quote` chốt nội dung. **Không** kêu gọi like/chia sẻ/đăng ký ở cảnh cuối vì outro đã có; nếu kịch bản có câu kêu gọi thì hỏi người dùng.
- Không lặp một kiểu cảnh quá 2 lần liền. Chữ trên hình ngắn (≤ 6–8 từ/ý). Nhấn 1–3 từ mỗi dòng bằng `*…*`.
- Không bịa số liệu: chỉ dùng `stat` / `chart` khi kịch bản có số.
- `thumbnail`: tiêu đề 3–8 từ, gây tò mò nhưng đúng sự thật; thiếu thì lấy tiêu đề + icon của cảnh `title` đầu tiên.
- Icon: tên Lucide kebab-case, tra bằng `npm run icons -- <từ khóa tiếng Anh>`; sai tên sẽ thành `sparkles` (có cảnh báo).
- **Tên/từ tiếng Anh**: VieNeuTTS đọc kém → thêm phiên âm vào `abbreviations` trong `config.json` (đã có ~170 mục).
  - Khóa viết thường khớp mọi kiểu hoa/thường; khóa có chữ hoa chỉ khớp đúng kiểu viết.
  - Phiên âm chỉ dùng âm tiết tiếng Việt hợp lệ ("Xờ pây ếch", không viết "Xpây").
  - Khi `npm run tts` cảnh báo từ nước ngoài chưa có phiên âm hoặc câu đọc chậm/dài bất thường (> 12 giây): đề xuất phiên âm để người dùng duyệt.

### Các kiểu `visual`

| type | Dùng khi | Trường |
|---|---|---|
| `title` | Mở bài, chuyển phần, kết bài | `title`, `subtitle?`, `icon?` |
| `icon` | Một khái niệm / ý chính | `icon`, `title`, `caption?` |
| `bullets` | Liệt kê 2–6 ý | `heading?`, `items: [{icon?, text}]`, `revealAt?` |
| `steps` | Quy trình, mốc thời gian (≤5) | `heading?`, `steps: string[]`, `revealAt?` |
| `stat` | Một con số nổi bật | `value`, `prefix?`, `suffix?`, `decimals?`, `label`, `icon?`, `items?` (thẻ tên, hiện theo câu 2); `%` và ≤100 → vòng tròn |
| `compare` | So sánh 2 phía | `heading?`, `left`, `right`: `{title, icon?, items?, tone?: good/bad/neutral}` (mặc định trái bad, phải good) |
| `quote` | Câu chốt, trích dẫn | `text`, `author?` |
| `chart` | Nhiều số liệu (≤6 cột) | `heading?`, `unit?`, `bars: [{label, value}]`, `revealAt?` |

**Thời điểm hiện phần tử** (bullets/steps/chart): số phần tử = số câu → hiện theo từng câu; = số câu − 1 → câu đầu là câu dẫn; khác → `revealAt` (chỉ số câu từ 0, vd `[1, 2, 3, 3]`). `compare` 3 câu: trái hiện ở câu 2, phải ở câu 3.

## Cấu trúc mã

- `pipeline/` (tsx): `tts.ts` (VieNeuTTS từng câu, cache theo nội dung; cộng intro/outro vào timeline + SRT), `short.ts`, `thumbnail.ts`, `remotion.ts`, `logo.ts`, `logo-png.ts`; `lib/normalize.ts` (số → chữ, đơn vị, phiên âm), `lib/text.ts` (tách câu, chia phụ đề), `lib/validate.ts`.
- `src/`: `Main.tsx` ghép cảnh + âm thanh + phụ đề; `scenes/*Scene.tsx`; `components/` (Intro, Outro, Subtitles, Thumbnail, BrandAsset, Brand); `lib.tsx` (theme, hiệu ứng, icon, `useLayout()`).
- **Thêm kiểu cảnh**: union `Visual` (`src/types.ts`) → `src/scenes/XScene.tsx` (có cả bố cục dọc) → `switch` trong `Main.tsx` → `TYPES` trong `lib/validate.ts` → bảng trên.
- **Khung dọc (Shorts)**: mọi cảnh/outro đọc `useLayout().vertical` và giữ nội dung trong vùng an toàn của Shorts (xem chú thích trong `lib.tsx`); phụ đề đặt sát đáy ở cả hai bố cục (người dùng chọn, chấp nhận có thể bị giao diện Shorts che), hiệu ứng karaoke: màu nhấn quét qua từng chữ, thời điểm ước lượng theo số ký tự (VieNeuTTS không có mốc thời gian từng từ). `short.ts` tạo `timeline.short.json` từ `timeline.json`: bỏ intro, chia phụ đề ngắn hơn. Shorts tối đa 3 phút.
- **Theme**: `kemjin-light` (mặc định) / `kemjin-dark` trong `config.json`. Chỉ dùng màu logo: cam #D97757, đen than #141413, nền ngà #FAF9F5, xám ấm. Không ghi cứng màu trong `src/`, luôn dùng biến theme. Đổi theme phải chạy lại `npm run tts`; thử nhanh: `$env:THEME="kemjin-dark"`.
- **Logo** "Scoop": viên kem cam có biểu tượng phát sóng, đặt trên ốc quế đáy tròn. Hình học ở `src/brand.ts`, dùng chung cho video (`Brand.tsx`) và file SVG. Sửa xong chạy `npm run logo` (SVG) + `npm run logo:png` (ảnh cho YouTube và Facebook → `assets/logo/png/`). Chữ logo là path từ font Be Vietnam Pro (OFL). **Không** dùng logo/tên Anthropic/Claude làm nhận diện kênh.

## VieNeuTTS

- `D:/AI/TTS/VieNeuTTS/0.4.1/VieNeuTTS/VieNeuTTS.exe --smoke "<văn bản>" --voice "<giọng>" -o out.wav` (WAV 48 kHz, CPU, ~8 giây nạp model mỗi lần; mặc định 3 tiến trình song song).
- Giọng: Adam, Adam bựa, Trúc Ly, Thiện Minh, Mai Anh, Hải Đăng, Thùy Dung, Thiền Tâm Đức, Ngọc Huyền, Quang Sơn, Ngọc Trân, Minh Đức, Phạm Tuyên, Thái Sơn, Xuân Vĩnh, Thanh Bình, Ngọc Linh, Đoan Trang, Thục Đoan, Minh Triết, Mỹ Duyên, Quỳnh Anh, Đức Trí, Kim Thanh, Quốc Tuấn.
