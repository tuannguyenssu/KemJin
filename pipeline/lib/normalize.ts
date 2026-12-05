// Chuẩn hóa văn bản tiếng Việt trước khi đưa vào TTS:
// số -> chữ, đơn vị, giờ, ngày, khoảng số, chữ viết tắt.
// Phụ đề vẫn hiển thị văn bản gốc, chỉ giọng đọc dùng văn bản đã chuẩn hóa.

const DIGITS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

function readTriple(n: number, full: boolean): string {
  const h = Math.floor(n / 100);
  const t = Math.floor((n % 100) / 10);
  const o = n % 10;
  const out: string[] = [];
  if (full || h > 0) out.push(DIGITS[h], 'trăm');
  if (t === 0) {
    if (o > 0 && (full || h > 0)) out.push('linh');
  } else if (t === 1) {
    out.push('mười');
  } else {
    out.push(DIGITS[t], 'mươi');
  }
  if (o > 0) {
    if (o === 1 && t > 1) out.push('mốt');
    else if (o === 5 && t > 0) out.push('lăm');
    else if (o === 4 && t > 1) out.push('tư');
    else out.push(DIGITS[o]);
  }
  return out.join(' ');
}

/** Đọc số nguyên không âm thành chữ tiếng Việt. */
export function readInteger(n: number): string {
  if (!Number.isFinite(n) || n < 0) return String(n);
  if (n === 0) return 'không';
  if (n >= 1e9) {
    const high = Math.floor(n / 1e9);
    const rest = n % 1e9;
    return (readInteger(high) + ' tỷ' + (rest > 0 ? ' ' + readBelowBillion(rest, true) : '')).trim();
  }
  return readBelowBillion(n, false);
}

function readBelowBillion(n: number, full: boolean): string {
  const units = ['', 'nghìn', 'triệu'];
  const groups: number[] = [];
  let x = n;
  while (x > 0) {
    groups.push(x % 1000);
    x = Math.floor(x / 1000);
  }
  if (full) while (groups.length < 3) groups.push(0);
  const parts: string[] = [];
  let started = false;
  for (let i = groups.length - 1; i >= 0; i--) {
    const g = groups[i];
    if (g === 0) continue;
    parts.push(readTriple(g, started || full) + (units[i] ? ' ' + units[i] : ''));
    started = true;
  }
  return parts.join(' ');
}

/** Đọc chuỗi số kiểu Việt Nam: "1.000.000", "3,5", "12". */
export function readNumberToken(token: string): string {
  let intPart = token;
  let decPart = '';
  const comma = token.indexOf(',');
  if (comma >= 0) {
    intPart = token.slice(0, comma);
    decPart = token.slice(comma + 1);
  } else if (/^\d+\.\d{1,2}$/.test(token)) {
    // "3.5" kiểu quốc tế -> coi là số thập phân
    [intPart, decPart] = token.split('.');
  }
  intPart = intPart.replace(/\./g, '');
  let s = readInteger(parseInt(intPart, 10));
  if (decPart) {
    const dec = decPart.startsWith('0')
      ? decPart.split('').map((d) => DIGITS[+d]).join(' ')
      : readInteger(parseInt(decPart, 10));
    s += ' phẩy ' + dec;
  }
  return s;
}

const UNITS: [RegExp, string][] = [
  [/^km\/h$/i, 'ki lô mét trên giờ'],
  [/^km2$|^km²$/i, 'ki lô mét vuông'],
  [/^m2$|^m²$/i, 'mét vuông'],
  [/^m3$|^m³$/i, 'mét khối'],
  [/^km$/i, 'ki lô mét'],
  [/^cm$/i, 'xen ti mét'],
  [/^mm$/i, 'mi li mét'],
  [/^m$/, 'mét'],
  [/^kg$/i, 'ki lô gam'],
  [/^mg$/i, 'mi li gam'],
  [/^g$/, 'gam'],
  [/^ml$/i, 'mi li lít'],
  [/^l$/, 'lít'],
  [/^kcal$/i, 'ki lô ca lo'],
  [/^°C$/i, 'độ C'],
  [/^h$/, 'giờ'],
  [/^ph$/, 'phút'],
  [/^(vnđ|vnd|đ)$/i, 'đồng'],
  [/^usd$/i, 'đô la Mỹ'],
  [/^gb$/i, 'gi ga bai'],
  [/^mb$/i, 'mê ga bai'],
  [/^tr$/, 'triệu'],
  [/^k$/, 'nghìn'],
];

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function normalizeForTTS(input: string, abbreviations: Record<string, string> = {}): string {
  let s = input;

  // Bỏ ký tự trang trí / markdown
  s = s.replace(/[*_#`~|<>\[\]{}]/g, ' ');
  s = s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ');

  // Chữ viết tắt / phiên âm (khớp nguyên từ), chuỗi dài xử lý trước.
  // Khóa viết thường (vd "chatbot") khớp mọi kiểu hoa thường ("Chatbot" đầu câu);
  // khóa có chữ hoa (vd "AI", "Meta") chỉ khớp đúng kiểu viết đó.
  // Không khớp ngay sau "°" để "25°C" vẫn đọc là "độ C" (khóa "C" = ngôn ngữ C).
  const keys = Object.keys(abbreviations).sort((a, b) => b.length - a.length);
  for (const k of keys) {
    const flags = k === k.toLowerCase() ? 'giu' : 'gu';
    const re = new RegExp(`(^|[^\\p{L}\\p{N}°])${escapeRe(k)}(?=$|[^\\p{L}\\p{N}])`, flags);
    s = s.replace(re, (_m, pre) => `${pre}${abbreviations[k]}`);
  }

  // Ngày đầy đủ dd/mm/yyyy
  s = s.replace(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g, (_m, d, mo, y) => `${d} tháng ${mo} năm ${y}`);
  // Giờ: 22:30, 22h30, 22h
  s = s.replace(/\b(\d{1,2}):(\d{2})\b/g, (_m, h, mi) => (mi === '00' ? `${h} giờ` : `${h} giờ ${mi}`));
  s = s.replace(/\b(\d{1,2})h(\d{2})\b/g, (_m, h, mi) => `${h} giờ ${mi}`);
  // Tiền tệ đứng trước: $100 -> 100 đô la
  s = s.replace(/\$\s?(\d[\d.,]*)/g, (_m, n) => `${n} đô la`);
  // Khoảng số: 7-8 -> 7 đến 8
  s = s.replace(/(\d)\s?[-–]\s?(\d)/g, '$1 đến $2');
  // Phần trăm
  s = s.replace(/(\d)\s?%/g, '$1 phần trăm');

  // Số + đơn vị liền sau
  s = s.replace(/(\d[\d.,]*)\s?([A-Za-zđĐ°²³/]+)(?=$|[^\p{L}\p{N}])/gu, (m, num, unit) => {
    for (const [re, word] of UNITS) if (re.test(unit)) return `${num} ${word}`;
    return m;
  });

  // Số -> chữ
  s = s.replace(/\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?/g, (tok) => readNumberToken(tok.replace(/[.,]$/, '')));

  return s.replace(/\s+/g, ' ').trim();
}

// Cấu trúc âm tiết tiếng Việt (đã bỏ dấu thanh): phụ âm đầu? + nguyên âm (1–3) + âm cuối?
const VI_SYLLABLE = /^(ngh|ng|gh|gi|kh|nh|ph|qu|th|tr|ch|[bcdđghklmnprstvx])?[aăâeêioôơuưy]{1,3}(ng|nh|ch|[cmnpt])?$/;
const TONE_MARKS = /[\u0300\u0301\u0303\u0309\u0323]/g;

/**
 * Tìm các từ không phải âm tiết tiếng Việt trong văn bản ĐÃ chuẩn hóa
 * (thường là tên/thuật ngữ tiếng nước ngoài chưa có phiên âm trong abbreviations).
 */
export function foreignWords(spoken: string, abbreviations: Record<string, string> = {}): string[] {
  // Bỏ qua các từ do chính phần phiên âm sinh ra (vd "Prin" trong "Ma thiu Prin")
  const known = new Set(Object.values(abbreviations).flatMap((v) => v.toLowerCase().split(/[^\p{L}]+/u)));
  const out = new Set<string>();
  for (const w of spoken.split(/[^\p{L}]+/u)) {
    if (w.length < 2 || known.has(w.toLowerCase())) continue;
    const base = w.toLowerCase().normalize('NFD').replace(TONE_MARKS, '').normalize('NFC');
    if (!VI_SYLLABLE.test(base)) out.add(w);
  }
  return [...out];
}
