// Mở Remotion Studio để xem trước, hoặc xuất video MP4.
// Dùng: npm run preview -- <ten-du-an>   |   npm run render -- <ten-du-an>

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { ROOT, resolveProject } from './lib/project';

/** opts.props / opts.output: file props và file video khác mặc định (vd bản Shorts: timeline.short.json → out/short.mp4). */
export function runRemotion(
  mode: 'studio' | 'render',
  projectArg: string | undefined,
  opts: { props?: string; output?: string } = {},
): Promise<void> {
  const dir = resolveProject(projectArg);
  const props = opts.props ?? join(dir, 'timeline.json');
  if (!existsSync(props)) throw new Error(`Chưa có timeline.json. Hãy chạy: npm run tts -- ${projectArg}`);
  const q = (p: string) => `"${relative(ROOT, p).replace(/\\/g, '/')}"`;
  const args =
    mode === 'studio'
      ? ['remotion', 'studio', 'src/index.ts', `--public-dir=${q(dir)}`, `--props=${q(props)}`]
      : (mkdirSync(join(dir, 'out'), { recursive: true }),
        [
          'remotion',
          'render',
          'src/index.ts',
          'Main',
          q(opts.output ?? join(dir, 'out', 'video.mp4')),
          `--public-dir=${q(dir)}`,
          `--props=${q(props)}`,
          '--codec=h264',
          '--crf=20',
        ]);
  console.log(`> npx ${args.join(' ')}`);
  return new Promise((res, rej) => {
    const p = spawn('npx', args, { cwd: ROOT, stdio: 'inherit', shell: true });
    p.on('close', (code) => (code === 0 ? res() : rej(new Error(`Remotion kết thúc với mã ${code}`))));
  });
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('pipeline/remotion.ts')) {
  const [mode, project] = process.argv.slice(2);
  if (mode !== 'studio' && mode !== 'render') {
    console.error('Dùng: tsx pipeline/remotion.ts studio|render <ten-du-an>');
    process.exit(1);
  }
  runRemotion(mode, project)
    .then(() => mode === 'render' && console.log(`Xong! Video nằm ở: ${join(resolveProject(project), 'out', 'video.mp4')}`))
    .catch((e) => {
      console.error('LỖI:', e.message);
      process.exit(1);
    });
}
