# Dự án: Video motion graphics tự động (VieNeuTTS + Remotion)

<<<<<<< HEAD
Kịch bản → `scenes.json` → giọng đọc VieNeuTTS → video dựng bằng Remotion: bản dài 1920×1080 và YouTube Shorts 1080×1920. Kênh **KemJin News** (tin tức AI). **Không dùng ảnh**: mọi hình vẽ bằng code (icon Lucide, logo vector, chữ động, biểu đồ).

## Quy trình

| Bước | Lệnh / việc | Kết quả |
|---|---|---|
| 0 | *(chỉ có chủ đề)* tìm nguồn → viết kịch bản → **dừng chờ duyệt** | `script.txt`, `sources.md` |
| 1 | `npm run new -- <tên>` | `projects/YYYY-MM-DD-<tên>/script.txt` |
| 2 | Claude chia cảnh → **dừng chờ duyệt** | `scenes.json` |
| 3 | `npm run tts -- <dự án>` | `audio/*.wav`, `timeline.json`, `out/video.srt` |
| 4 | `npm run short -- <dự án>` (`--preview` để xem trước) | `out/short.mp4`, `out/short.srt` |
| 5 | `npm run thumb -- <dự án>` | thumbnail sáng + tối (`-alt`) |
| 6 | *chỉ khi được yêu cầu:* `npm run render -- <dự án>` (`preview` để xem trước) | `out/video.mp4` |

- **Ưu tiên Shorts.** Chỉ render video dài khi người dùng yêu cầu; không dùng `npm run make` (= tts + render + thumb + short) nếu chưa được yêu cầu video dài.
- **Shorts ≤ 180 giây** (bỏ intro, outro ~7 giây) → kịch bản Shorts ≤ ~2,5 phút. Video dài ~2–3 phút hoặc theo yêu cầu. Ước lượng ~16 ký tự/giây sau chuẩn hóa.
- **Shorts và video dài là hai dự án độc lập** khi kịch bản dài vượt giới hạn Shorts: mỗi dự án có đủ file riêng; tên Shorts = tên dự án dài + `-short` (vd `introduction-rust` ↔ `introduction-rust-short`).
- **Thumbnail**: dự án dài → ngang 1280×720, dự án Shorts → dọc 1080×1920. Tự nhận theo hậu tố `-short` hoặc video đã xuất; ép bằng `--long` / `--short`.
- **Tên dự án viết tắt được**: ưu tiên dự án có tên (bỏ ngày) khớp hoàn toàn, không có thì lấy dự án mới nhất chứa chuỗi đó. Gõ đủ tên khi có thể nhầm (vd `introduction-rust` và `introduction-rust-short`).
- Intro logo (3 giây) và outro kêu gọi đăng ký tự thêm (`brand` trong `config.json`), không khai báo trong `scenes.json`.

**Sửa gì thì chạy lại gì** (video dựng từ `timeline.json`, không đọc trực tiếp `scenes.json`):

| Thay đổi | Chạy lại |
|---|---|
| `narration`, `visual` trong `scenes.json`, `voice`, theme, phiên âm | `tts` (âm thanh có cache, nhanh) → `short` / `render` |
| `thumbnail` trong `scenes.json` | chỉ `thumb` |
| `audio` trong `config.json` | `tts` → `short` / `render` |
| Code trong `src/`, file nhạc / SFX | `short` / `render` mọi video đã xuất (không cần `tts`) |

**Viết kịch bản từ chủ đề:** đọc nguồn gốc (ưu tiên báo lớn, trang chính thức; ghi ngày đăng). `script.txt` viết văn nói, câu ngắn. `sources.md` là bảng *đoạn → thông tin → nguồn* + mục "chỗ cần thận trọng" (nguồn mâu thuẫn, số liệu khó kiểm chứng và cách xử lý).

## Hình ảnh & âm thanh chung (tự áp dụng cho mọi video, không khai báo trong `scenes.json`)

Logic ở `src/fx.ts`; muốn tắt/chỉnh cho cả dự án thì sửa ở đó hoặc `audio` trong `config.json`.

1. **Âm thanh** (`audio` trong `config.json`: `music`, `musicVolume` 0,1, `musicDuck` 0,45, `sfx`, `sfxVolume`):
   - Nhạc nền lặp suốt video, **tự hạ xuống khi có giọng đọc** (~20 dB dưới giọng), mở/tắt dần ở đầu/cuối. File: `src/assets/music/background.wav` (WAV để lặp đúng nhịp; MP3 chèn khoảng lặng). Bản mặc định tự tổng hợp (`npm run sfx -- --music`): 100 BPM, trống trầm + bass + arpeggio + pad, không hi-hat/tiếng cao. Có thể thay bằng nhạc không lời miễn phí bản quyền (giữ tên file).
   - Hiệu ứng âm thanh (`src/assets/sfx/`, tạo bằng `npm run sfx`, tổng hợp bằng ffmpeg nên không vướng bản quyền): `pop` khi phần tử hiện theo câu, `ting` khi con số `stat` đếm xong, `impact` ở cảnh mở đầu. Tiếng cùng loại cách nhau < 6 khung hình bị bỏ. **Chuyển cảnh không có tiếng** (người dùng thấy chói, đã bỏ hẳn; đừng thêm lại).
2. **Chuyển động liên tục** để hình không đứng yên khi đọc: cả cảnh phóng chậm 0 → 3,5%; icon/logo trôi nhẹ; thẻ/bước đang được nhắc có viền sáng "thở"; từ nhấn `*…*` có **nét bút dạ quang** quét dưới chữ sau khi chữ hiện (`RichText` nhận `delay`).
3. **Chuyển cảnh** tự chọn (trường `transition` của cảnh, mặc định `auto`):
   - Cảnh đầu: `hook` (phóng từ to về, nảy, rung nhẹ, chớp màu cam + tiếng `impact`) → mở đầu mạnh cho Shorts.
   - Cảnh `title` ở giữa video: `wipe` (vệt cam + đen than quét ngang, báo sang phần mới).
   - Các cảnh khác xoay vòng `slide` → `zoom` → `rise`; hiệu ứng ra của cảnh trước khớp hiệu ứng vào của cảnh sau.
   - Ép kiểu khác cho một cảnh: `"transition": "fade" | "slide" | "zoom" | "rise" | "wipe" | "cut"`.

## Quy tắc `scenes.json`
=======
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
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0

```json
{
  "title": "Tên video",
  "voice": "Thùy Dung",                                                         // tùy chọn, mặc định từ config.json
<<<<<<< HEAD
  "thumbnail": { "title": "AI *phá mã* Internet?", "icon": "globe-lock", "tag": "Nóng" },  // nên đề xuất sẵn
  "scenes": [ { "id": "s01", "narration": "Lời đọc…", "visual": { "type": "…" }, "transition": "auto" } ]  // transition tùy chọn
}
```

- `narration` **giữ nguyên lời kịch bản**, chỉ tách/gộp đoạn. Mỗi cảnh 1–5 câu (~5–20 giây). Mỗi câu kết thúc bằng `. ! ? …` (mỗi câu = 1 file âm thanh, dùng để căn thời gian).
- Cảnh đầu nên là `title`; cảnh cuối là `title` hoặc `quote`. **Không** kêu gọi like/đăng ký (outro đã có); nếu kịch bản có thì hỏi người dùng.
- Không lặp một kiểu cảnh quá 2 lần liền. Chữ trên hình ≤ 6–8 từ/ý; nhấn 1–3 từ mỗi dòng bằng `*…*`. Khung dọc hẹp: giữ chữ ngắn để không rớt một từ xuống dòng riêng.
- Không bịa số liệu: chỉ dùng `stat` / `chart` khi kịch bản có số. Tương tự, `terminal` / `code` chỉ dùng lệnh / mã có thật trong nguồn (vd README chính thức).
- `thumbnail`: tiêu đề 3–8 từ, gây tò mò nhưng đúng sự thật (thiếu thì lấy từ cảnh `title` đầu tiên). `tag` viết hoa chữ đầu mỗi từ ("Kinh Tế", "Thư Viện AI"), không viết hoa toàn bộ; từ viết tắt giữ nguyên.
- Icon: tên Lucide kebab-case, tra bằng `npm run icons -- <từ khóa tiếng Anh>`; sai tên → `sparkles` (có cảnh báo).
- **Logo thương hiệu**: `"icon": "brand:<tên>"` dùng được ở mọi trường `icon` (cả thumbnail), xem mục bên dưới.
=======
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
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0

### Các kiểu `visual`

| type | Dùng khi | Trường |
|---|---|---|
| `title` | Mở bài, chuyển phần, kết bài | `title`, `subtitle?`, `icon?` |
| `icon` | Một khái niệm / ý chính | `icon`, `title`, `caption?` |
| `bullets` | Liệt kê 2–6 ý | `heading?`, `items: [{icon?, text}]`, `revealAt?` |
<<<<<<< HEAD
| `steps` | Quy trình, mốc thời gian (≤ 5) | `heading?`, `steps: string[]`, `revealAt?` |
| `stat` | Một con số nổi bật | `value`, `prefix?`, `suffix?`, `decimals?`, `label`, `icon?`, `items?` (thẻ tên, hiện ở câu 2); `%` và ≤ 100 → vòng tròn |
| `compare` | So sánh 2 phía | `heading?`, `left`, `right`: `{title, icon?, items?, tone?: good/bad/neutral}` (mặc định trái bad, phải good) |
| `quote` | Câu chốt, trích dẫn | `text`, `author?` |
| `chart` | Nhiều số liệu (≤ 6 cột) | `heading?`, `unit?`, `bars: [{label, value}]`, `revealAt?` |
| `logos` | Nêu tên 1–6 công ty / sản phẩm | `heading?`, `items: [{icon: "brand:…", label?}]` (label mặc định = tên hãng), `revealAt?` |
| `terminal` | Lệnh cài đặt / chạy công cụ | `title?` (tên cửa sổ), `lines: string[]`: dòng `"$ …"` là lệnh (gõ từng ký tự theo câu), các dòng sau là kết quả; `revealAt?` (theo số lệnh); ≤ 10 dòng |
| `code` | Đoạn mã minh họa (≤ 14 dòng) | `title?` (tên file), `code` (xuống dòng bằng `
`), `highlight?: number[]` (số dòng từ 1, sáng lần lượt theo câu), `revealAt?` |
| `timeline` | Các mốc thời gian (≤ 5) | `heading?`, `events: [{date, text}]`, `revealAt?` |

**Thời điểm hiện phần tử** (bullets/steps/chart/logos/timeline; terminal theo số lệnh; code theo số dòng `highlight`): số phần tử = số câu → mỗi câu một phần tử; = số câu − 1 → câu đầu là câu dẫn; khác → dùng `revealAt` (chỉ số câu từ 0, vd `[1, 2, 3, 3]`), không có thì rải đều. `compare` (không có `revealAt`): 2 câu → trái ở câu 1, phải ở câu 2; 3 câu → trái ở câu 2, phải ở câu 3.

### Logo thương hiệu (`src/brands.json`, ~100 logo)

- Nguồn: **LobeHub Icons** (hãng/mô hình AI, MIT) + **Simple Icons** (thương hiệu công nghệ, CC0); chỉ nhận logo một màu, **luôn tô màu theme** (không dùng màu gốc của hãng).
- `npm run brands -- <từ khóa>` tra cứu cả hai nguồn; `npm run brands -- add <tên>` thêm (ưu tiên LobeHub), `add <tên>=si:<slug>` / `=lh:<slug>` chọn nguồn; `list`, `remove <tên>`. `npm run icons` cũng hiện logo đã có.
- Chưa có: Amazon (chỉ có AWS), Azure và Doubao (bị loại vì có hiệu ứng trong suốt). OpenAI và Microsoft chỉ có ở LobeHub.
- Chỉ dùng logo khi nội dung nói về chính hãng đó (minh họa tin tức); không dùng làm nhận diện kênh, không gợi ý hãng tài trợ. Logo dạng chữ dài (AMD, Samsung, IBM…) hiển thị nhỏ → ưu tiên logo biểu tượng.

### Phiên âm tiếng Anh (`abbreviations` trong `config.json`, ~210 mục)

VieNeuTTS đọc kém từ nước ngoài → thêm phiên âm, chèn đúng thứ tự chữ cái.
- Khóa viết thường khớp mọi kiểu hoa/thường; khóa có chữ hoa chỉ khớp đúng kiểu viết. Khóa dài được xử lý trước.
- Chỉ dùng âm tiết tiếng Việt hợp lệ ("Xờ pây ếch", không viết "Xpây").
- Khi chia cảnh hoặc khi `tts` cảnh báo (từ chưa có phiên âm, câu > 12 giây): đề xuất phiên âm để người dùng duyệt.

## Cấu trúc mã

- `pipeline/` (tsx): `tts.ts` (validate → VieNeuTTS từng câu, cache theo nội dung → timeline + SRT, cộng intro/outro), `short.ts` (`timeline.short.json`: bỏ intro, phụ đề ngắn hơn), `thumbnail.ts` (đọc `scenes.json`), `remotion.ts`, `make.ts`, `brands.ts` (tra/thêm logo → `src/brands.json`), `audio-assets.ts` (`npm run sfx`: tạo SFX + nhạc nền mặc định), `icons.ts`, `logo.ts`, `logo-png.ts`; `lib/normalize.ts` (số → chữ, đơn vị, phiên âm), `lib/text.ts` (tách câu, chia phụ đề), `lib/validate.ts`.
- `src/`: `Main.tsx` ghép cảnh + giọng đọc + nhạc nền + SFX + phụ đề; `fx.ts` (chọn chuyển cảnh, lịch SFX, âm lượng nhạc theo khung hình); `scenes/*Scene.tsx`; `components/` (SceneShell = khung + hiệu ứng vào/ra, Wipe, Intro, Outro, Subtitles, Thumbnail, BrandAsset, Brand); `assets/` (sfx, music); `lib.tsx` (theme, hiệu ứng, `Icon` gồm cả logo `brand:`, `useLayout()`, `revealFrames`); `brands.json` (đường vẽ logo).
- **Thêm kiểu cảnh**: union `Visual` (`src/types.ts`) → `src/scenes/XScene.tsx` (có bố cục dọc, bọc trong `SceneShell`) → `switch` trong `Main.tsx` → `TYPES` trong `lib/validate.ts` → `revealCount` trong `src/fx.ts` (nếu phần tử hiện theo câu, để có tiếng `pop`) → bảng trên.
- **Khung dọc**: mọi cảnh/outro đọc `useLayout().vertical` và giữ nội dung trong vùng an toàn của Shorts (chú thích trong `lib.tsx`).
- **Phụ đề** (`Subtitles.tsx`): **chỉ có chữ, không khung nền**, màu `theme.text`; sát đáy ở cả hai bố cục (người dùng chọn, chấp nhận có thể bị giao diện Shorts che). Hiệu ứng karaoke: màu nhấn quét qua từng chữ, thời điểm ước lượng theo số ký tự (VieNeuTTS không có mốc thời gian từng từ). `subtitleBg` / `subtitleText` trong theme hiện không dùng.
- **Font**: Be Vietnam Pro (chữ), JetBrains Mono (`monoFamily`, cho terminal/code), đều có tiếng Việt.
- **Theme**: `kemjin-light` (mặc định) / `kemjin-dark` trong `config.json`; thử nhanh `$env:THEME="kemjin-dark"`. Chỉ dùng màu logo: cam #D97757, đen than #141413, nền ngà #FAF9F5, xám ấm. Không ghi cứng màu trong `src/`, luôn dùng biến theme.
- **Logo** "Scoop": viên kem cam có biểu tượng phát sóng trên ốc quế đáy tròn. Hình học ở `src/brand.ts` (dùng chung cho `Brand.tsx` và SVG); sửa xong chạy `npm run logo` + `npm run logo:png` (→ `assets/logo/png/`). Chữ logo là path từ font Be Vietnam Pro (OFL). **Không** dùng logo/tên Anthropic/Claude làm nhận diện kênh.
=======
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
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0

## VieNeuTTS

- `D:/AI/TTS/VieNeuTTS/0.4.1/VieNeuTTS/VieNeuTTS.exe --smoke "<văn bản>" --voice "<giọng>" -o out.wav` (WAV 48 kHz, CPU, ~8 giây nạp model mỗi lần; mặc định 3 tiến trình song song).
- Giọng: Adam, Adam bựa, Trúc Ly, Thiện Minh, Mai Anh, Hải Đăng, Thùy Dung, Thiền Tâm Đức, Ngọc Huyền, Quang Sơn, Ngọc Trân, Minh Đức, Phạm Tuyên, Thái Sơn, Xuân Vĩnh, Thanh Bình, Ngọc Linh, Đoan Trang, Thục Đoan, Minh Triết, Mỹ Duyên, Quỳnh Anh, Đức Trí, Kim Thanh, Quốc Tuấn.
