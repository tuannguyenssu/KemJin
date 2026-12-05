// Bước tạo giọng đọc: scenes.json -> audio/*.wav + timeline.json + out/video.srt
// Dùng: npm run tts -- <ten-du-an>

import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ScenesFile, SubChunk, Timeline, TimelineBrand, TimelineScene, TimelineSentence } from '../src/types';
import { foreignWords, normalizeForTTS } from './lib/normalize';
import { activeTheme, loadConfig, resolveProject, type Config } from './lib/project';
<<<<<<< HEAD
import { chunkSubtitle, splitSentences, srtTime } from './lib/text';
=======
import { chunkSubtitle, splitSentences } from './lib/text';
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
import { validateScenes } from './lib/validate';
import { wavDuration } from './lib/wav';

type Job = { key: string; spoken: string; file: string };

function synth(cfg: Config, voice: string, job: Job): Promise<void> {
  return new Promise((res, rej) => {
    const tmp = job.file.replace(/\.wav$/, '.tmp.wav');
    const p = spawn(cfg.tts.exe, ['--smoke', job.spoken, '--voice', voice, '-o', tmp], { windowsHide: true });
    let log = '';
    p.stdout.on('data', (d) => (log += d));
    p.stderr.on('data', (d) => (log += d));
    p.on('error', rej);
    p.on('close', (code) => {
      if (code === 0 && existsSync(tmp)) {
        renameSync(tmp, job.file);
        res();
      } else {
        rmSync(tmp, { force: true });
        rej(new Error(`VieNeuTTS lỗi (mã ${code}) với câu: "${job.spoken}"\n${log.trim().split('\n').slice(-5).join('\n')}`));
      }
    });
  });
}

async function runPool<T>(items: T[], limit: number, fn: (item: T, i: number) => Promise<void>) {
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      await fn(items[i], i);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
}

<<<<<<< HEAD
=======
function srtTime(sec: number) {
  const ms = Math.round(sec * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const pad = (n: number, w = 2) => String(n).padStart(w, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms % 1000, 3)}`;
}

>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
async function main() {
  const dir = resolveProject(process.argv[2]);
  const cfg = loadConfig();
  const scenesPath = join(dir, 'scenes.json');
  if (!existsSync(scenesPath)) throw new Error(`Chưa có ${scenesPath}. Hãy nhờ Claude chia cảnh từ script.txt trước.`);
  const input: ScenesFile = JSON.parse(readFileSync(scenesPath, 'utf8'));
  const { errors, warnings } = validateScenes(input);
  warnings.forEach((w) => console.warn(`CẢNH BÁO: ${w}`));
  if (errors.length) throw new Error(`scenes.json có lỗi:\n  - ${errors.join('\n  - ')}`);
  const voice = input.voice || cfg.tts.voice;
  const { fps } = cfg.video;
  const audioDir = join(dir, 'audio');
  mkdirSync(audioDir, { recursive: true });
  mkdirSync(join(dir, 'out'), { recursive: true });

  // 1. Tách câu + chuẩn hóa
  const prep = (text: string) => {
    const spoken = normalizeForTTS(text, cfg.abbreviations);
    const key = createHash('sha1').update(`${voice}\n${spoken}`).digest('hex').slice(0, 12);
    return { text, spoken, key, file: join(audioDir, `${key}.wav`) };
  };
  const plan = input.scenes.map((sc) => ({ scene: sc, sentences: splitSentences(sc.narration).map(prep) }));
  for (const p of plan) if (!p.sentences.length) throw new Error(`Cảnh ${p.scene.id} không có lời đọc.`);
  const brand = cfg.brand;
  const outroCfg = brand?.outro?.enabled ? brand.outro : undefined;
  const outroSentences = outroCfg?.narration ? splitSentences(outroCfg.narration).map(prep) : [];

  // 2. Tạo giọng (bỏ qua câu đã có trong cache)
  const all = [...plan.flatMap((p) => p.sentences), ...outroSentences];
  const foreign = [...new Set(all.flatMap((s) => foreignWords(s.spoken, cfg.abbreviations)))];
  if (foreign.length) {
    console.warn(`CẢNH BÁO: các từ có thể là tiếng nước ngoài, chưa có phiên âm: ${foreign.join(', ')}\n  → Thêm vào abbreviations trong config.json (vd "Gemini": "Giê mi nai") để giọng đọc chuẩn hơn.`);
  }
  const jobs = [...new Map(all.filter((s) => !existsSync(s.file)).map((s) => [s.key, s])).values()];
  console.log(`Giọng: ${voice} | ${all.length} câu | cần tạo mới: ${jobs.length} | song song: ${cfg.tts.concurrency}`);
  const t0 = Date.now();
  let done = 0;
  await runPool(jobs, cfg.tts.concurrency, async (job) => {
    try {
      await synth(cfg, voice, job);
    } catch (e) {
      console.warn(`  thử lại: ${(e as Error).message.split('\n')[0]}`);
      await synth(cfg, voice, job);
    }
    done++;
    console.log(`  [${done}/${jobs.length}] ${job.text.slice(0, 70)}${job.text.length > 70 ? '…' : ''}`);
  });
  if (jobs.length) console.log(`Tạo giọng xong sau ${((Date.now() - t0) / 1000).toFixed(0)} giây.`);

  // 3. Dựng timeline
  const pause = cfg.tts.pauseBetweenSentences;
  const tail = cfg.tts.sceneTailPadding;
  const scenes: TimelineScene[] = [];
  const srt: string[] = [];

  /** Xếp các câu nối tiếp nhau từ giây `lead` của một đoạn bắt đầu ở khung `offset`. */
  const layout = (list: ReturnType<typeof prep>[], offset: number, lead: number, label: string) => {
    let t = lead;
    const sentences: TimelineSentence[] = list.map((s) => {
      const dur = wavDuration(s.file);
      // Giọng đọc bình thường ~12–16 ký tự/giây. Chậm hơn 7 ký tự/giây thường là đọc lỗi (tên tiếng Anh, ký hiệu lạ).
      if (dur > 4 && s.spoken.length / dur < 7) {
        console.warn(`CẢNH BÁO: câu đọc chậm bất thường (${dur.toFixed(1)}s) ở ${label}: "${s.text}"\n  → Kiểm tra tên riêng/ký hiệu, thêm phiên âm vào abbreviations trong config.json rồi chạy lại.`);
      }
      const from = Math.round(t * fps);
      const durationInFrames = Math.ceil(dur * fps);
      const chunks = cfg.subtitles.enabled ? chunkSubtitle(s.text, cfg.subtitles.maxCharsPerChunk) : [];
      const totalChars = chunks.reduce((a, c) => a + c.length, 0) || 1;
      let acc = 0;
      const subs: SubChunk[] = chunks.map((c) => {
        const a = from + Math.round((acc / totalChars) * durationInFrames);
        acc += c.length;
        const b = from + Math.round((acc / totalChars) * durationInFrames);
        srt.push(`${srt.length + 1}\n${srtTime((offset + a) / fps)} --> ${srtTime((offset + b) / fps)}\n${c}\n`);
        return { text: c, from: a, to: b };
      });
      t += dur + pause;
      return { text: s.text, audio: `audio/${s.key}.wav`, from, durationInFrames, subs };
    });
    return { sentences, end: list.length ? t - pause : t };
  };

  // Intro logo (không có lời đọc) → các cảnh bắt đầu sau intro
  const introFrames = brand?.intro?.enabled ? Math.round(brand.intro.seconds * fps) : 0;
  let cursor = introFrames;
  for (const p of plan) {
    // 0.3 giây lặng đầu cảnh cho hình kịp xuất hiện
    const { sentences, end } = layout(p.sentences, cursor, 0.3, `cảnh ${p.scene.id}`);
    const durationInFrames = Math.ceil((end + tail) * fps);
<<<<<<< HEAD
    scenes.push({ id: p.scene.id, visual: p.scene.visual, ...(p.scene.transition ? { transition: p.scene.transition } : {}), from: cursor, durationInFrames, sentences });
=======
    scenes.push({ id: p.scene.id, visual: p.scene.visual, from: cursor, durationInFrames, sentences });
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
    cursor += durationInFrames;
  }

  // Outro kêu gọi like/share/comment/đăng ký
  let outro: TimelineBrand['outro'];
  if (outroCfg) {
    const { sentences, end } = layout(outroSentences, cursor, 0.6, 'outro');
    const durationInFrames = Math.max(Math.round(outroCfg.minSeconds * fps), Math.ceil((end + 1.2) * fps));
    outro = { from: cursor, durationInFrames, title: outroCfg.title, subtitle: outroCfg.subtitle, sentences };
    cursor += durationInFrames;
  }

  const timeline: Timeline = {
    title: input.title,
    width: cfg.video.width,
    height: cfg.video.height,
    fps,
    theme: activeTheme(cfg),
    subtitles: cfg.subtitles.enabled,
    totalFrames: cursor,
    scenes,
    brand: brand && {
      name: brand.name,
      tagline: brand.tagline,
      intro: introFrames ? { from: 0, durationInFrames: introFrames } : undefined,
      outro,
    },
<<<<<<< HEAD
    audio: cfg.audio,
=======
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
  };
  writeFileSync(join(dir, 'timeline.json'), JSON.stringify(timeline, null, 2));
  writeFileSync(join(dir, 'out', 'video.srt'), srt.join('\n'));
  console.log(`Đã ghi timeline.json: ${scenes.length} cảnh, tổng ${(cursor / fps).toFixed(1)} giây.`);
}

main().catch((e) => {
  console.error('LỖI:', e.message);
  process.exit(1);
});
