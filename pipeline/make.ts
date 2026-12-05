// Chạy trọn gói: tạo giọng → xuất video ngang → thumbnail → bản YouTube Shorts (khung dọc).
// Dùng: npm run make -- <ten-du-an>

import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { ROOT, resolveProject } from './lib/project';
import { runRemotion } from './remotion';
import { makeShort } from './short';
import { makeThumbnail } from './thumbnail';

const project = process.argv[2];
const dir = resolveProject(project);
const tts = spawnSync('npx', ['tsx', 'pipeline/tts.ts', `"${dir}"`], { cwd: ROOT, stdio: 'inherit', shell: true });
if (tts.status !== 0) process.exit(tts.status ?? 1);
runRemotion('render', dir)
<<<<<<< HEAD
  .then(() => makeThumbnail(dir, 'both')) // make xuất cả video dài lẫn Shorts
=======
  .then(() => makeThumbnail(dir))
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
  .then(() => makeShort(dir))
  .then(() => console.log(`Xong! Video, thumbnail và bản Shorts nằm ở: ${join(dir, 'out')}`))
  .catch((e) => {
    console.error('LỖI:', e.message);
    process.exit(1);
  });
