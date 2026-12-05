// Tạo hiệu ứng âm thanh (SFX) và nhạc nền mặc định bằng ffmpeg (tổng hợp từ sóng sin/nhiễu → không vướng bản quyền).
// Dùng: npm run sfx   → src/assets/sfx/*.wav, src/assets/music/background.wav (thêm -- --music để tạo lại nhạc)
// Muốn dùng nhạc khác: thay file src/assets/music/background.wav (giữ tên), nên là nhạc không lời, lặp được.
// Dùng WAV vì MP3 chèn khoảng lặng đầu/cuối → lặp bị hụt nhịp.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const SFX = join(ROOT, 'src', 'assets', 'sfx');
const MUSIC = join(ROOT, 'src', 'assets', 'music');
mkdirSync(SFX, { recursive: true });
mkdirSync(MUSIC, { recursive: true });

const ff = (args: string[]) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
const RATE = 48000;

// ---------- SFX ----------
const sfx: Record<string, { expr: string; dur: number; filter: string }> = {
  // Bụp (phần tử hiện): giọt nước tròn, trầm 520 → 410 Hz, vào mềm 4 ms, có lớp trầm nửa tần số; lọc bỏ trên 1,8 kHz
  pop: {
    dur: 0.18,
    expr: 'min(1,t/0.004)*(0.6*sin(2*PI*(520*t-450*t*t))+0.25*sin(2*PI*(260*t-225*t*t)))*exp(-30*t)',
    filter: 'lowpass=f=1800,afade=t=out:st=0.14:d=0.04',
  },
  // Ting (con số đếm xong): hai nốt gỗ kiểu marimba C5 → G5 cách 0,09 giây, ấm và trầm; tiếng gõ dùi (họa âm ×4) tắt rất nhanh
  ting: {
    dur: 0.8,
    expr: '0.45*gte(t,0)*min(1,(t-0)/0.003)*(sin(2*PI*523.25*(t-0))+0.12*sin(2*PI*2093.0*(t-0))*exp(-40*(t-0)))*exp(-7*(t-0))+0.4*gte(t,0.09)*min(1,(t-0.09)/0.003)*(sin(2*PI*783.99*(t-0.09))+0.12*sin(2*PI*3135.96*(t-0.09))*exp(-40*(t-0.09)))*exp(-7*(t-0.09))',
    filter: 'lowpass=f=3000,afade=t=out:st=0.65:d=0.15',
  },
  // Va chạm (cảnh mở đầu): tiếng "bùm" trầm êm, sin 95 → 50 Hz vào mềm 8 ms + lớp thân 190 Hz tắt nhanh;
  // không có tiếng nổ nhiễu, lọc bỏ trên 800 Hz
  impact: {
    dur: 0.9,
    expr: 'min(1,t/0.008)*(0.85*sin(2*PI*(50*t+45/6*(1-exp(-6*t))))*exp(-5*t)+0.25*sin(2*PI*190*t)*exp(-14*t))',
    filter: 'lowpass=f=800,afade=t=out:st=0.7:d=0.2',
  },
};

for (const [name, s] of Object.entries(sfx)) {
  const out = join(SFX, `${name}.wav`);
  const src = `aevalsrc='${s.expr}':d=${s.dur}:s=${RATE}`;
  ff(['-f', 'lavfi', '-i', src, '-af', s.filter, '-ac', '2', '-ar', String(RATE), out]);
  console.log(`  ✓ ${out}`);
}

// ---------- Nhạc nền (100 BPM, 16 ô nhịp = 38,4 giây, lặp liền mạch) ----------
// Vòng hợp âm C – Am – F – G (mỗi hợp âm 1 ô nhịp = 2,4 giây), gồm 4 lớp:
//   trống trầm mỗi phách · bass nốt gốc (phách 1, 3 + móc trước phách 4) · arpeggio móc đơn · pad êm làm nền.
// Không dùng hi-hat / tiếng cao; lọc bỏ trên 4 kHz để không chói.
// Nốt ngắn tính theo thời gian cục bộ (bắt đầu lại mỗi nốt) → không cần khớp pha; pad làm tròn tần số theo bội 1/38,4 Hz.
const music = join(MUSIC, 'background.wav');
if (existsSync(music) && !process.argv.includes('--music')) {
  console.log(`  (giữ nguyên nhạc nền ${music}; tạo lại: npm run sfx -- --music)`);
} else {
  const BEAT = 0.6; // 100 BPM
  const BAR = BEAT * 4;
  const LOOP = BAR * 16;
  const r = (f: number) => (Math.round(f * LOOP) / LOOP).toFixed(5);
  // Nốt hợp âm (quãng 3–4) và nốt gốc bass (quãng 2)
  const CHORDS = [
    { root: 65.41, notes: [130.81, 164.81, 196.0, 261.63] }, // C
    { root: 55.0, notes: [110.0, 130.81, 164.81, 220.0] }, // Am
    { root: 43.65, notes: [87.31, 110.0, 130.81, 174.61] }, // F
    { root: 49.0, notes: [98.0, 123.47, 146.83, 196.0] }, // G
  ];
  const k = `mod(floor(t/${BAR}),4)`; // hợp âm của ô nhịp hiện tại
  const pick = (f: (c: (typeof CHORDS)[number]) => string) => CHORDS.map((c, i) => `eq(${k},${i})*(${f(c)})`).join('+');
  const tb = `mod(t,${BEAT})`; // thời gian trong phách
  const nb = `floor(mod(t,${BAR})/${BEAT})`; // số phách trong ô (0–3)
  const t8 = `mod(t,${BEAT / 2})`; // thời gian trong móc đơn
  const n8 = `floor(mod(t,${BAR})/${BEAT / 2})`; // số móc đơn trong ô (0–7)
  const attack = (tl: string) => `min(1,${tl}/0.004)`; // tránh tiếng "tách" đầu nốt

  // Trống trầm: sin trượt cao độ 140 → 48 Hz, tắt nhanh
  const kick = `sin(2*PI*(48*${tb}+92/22*(1-exp(-22*${tb}))))*exp(-9*${tb})*${attack(tb)}`;
  // Bass: phách 1 và 3 nốt gốc, phách 4 (nửa sau) nốt quãng 5
  const t16 = `mod(t,${BEAT / 2})`;
  const bassNote = (f: number) => `(sin(2*PI*${f}*${tb})+0.35*sin(2*PI*${f * 2}*${tb}))*exp(-4*${tb})*${attack(tb)}`;
  const bass5 = (f: number) => `(sin(2*PI*${f * 1.5}*${t16})+0.35*sin(2*PI*${f * 3}*${t16}))*exp(-6*${t16})*${attack(t16)}`;
  const bass = pick((c) => `(eq(${nb},0)+eq(${nb},2))*${bassNote(c.root)}+eq(${n8},7)*${bass5(c.root)}`);
  // Arpeggio móc đơn, lên xuống qua các nốt hợp âm (quãng tám trên)
  const PATTERN = [0, 1, 2, 3, 2, 1, 2, 3];
  const arpNote = (f: number) => `(sin(2*PI*${f}*${t8})+0.2*sin(2*PI*${f * 2}*${t8}))*exp(-11*${t8})*${attack(t8)}`;
  const arp = pick((c) => PATTERN.map((idx, j) => `eq(${n8},${j})*${arpNote(c.notes[idx] * 2)}`).join('+'));
  // Pad: hai lớp cửa sổ Hann lệch nửa ô nhịp, chuyển hợp âm êm
  const padChord = (notes: number[]) =>
    notes.map((f, i) => `sin(2*PI*${r(f)}*t)*(0.85+0.15*sin(2*PI*t/${(LOOP / (3 + i)).toFixed(4)}))`).join('+');
  const padLayer = (off: number) => {
    const kk = `mod(floor((t+${off})/${BAR}),4)`;
    const tl = `mod(t+${off},${BAR})`;
    return `(0.5-0.5*cos(2*PI*${tl}/${BAR}))*(${CHORDS.map((c, i) => `eq(${kk},${i})*(${padChord(c.notes)})`).join('+')})`;
  };
  const pad = `${padLayer(0)}+${padLayer(BAR / 2)}`;

  const expr = `0.30*(${kick})+0.26*(${bass})+0.12*(${arp})+0.035*(${pad})`;
  ff([
    // Tổng hợp 2 vòng rồi giữ vòng thứ hai: tiếng vang của vòng trước tràn sang đầu vòng sau → lặp liền mạch
    '-f', 'lavfi', '-i', `aevalsrc='${expr}':d=${LOOP * 2}:s=${RATE}`,
    '-af', `lowpass=f=4000,aecho=0.8:0.5:300:0.18,atrim=start=${LOOP}:end=${LOOP * 2},asetpts=PTS-STARTPTS,loudnorm=I=-20:TP=-2`,
    '-ac', '1', '-ar', String(RATE), '-c:a', 'pcm_s16le', music,
  ]);
  console.log(`  ✓ ${music} (${LOOP} giây)`);
}
