// Tra cứu tên icon Lucide theo từ khóa tiếng Anh.
// Dùng: npm run icons -- sleep coffee phone

import { icons } from 'lucide-react';

const words = process.argv.slice(2).map((w) => w.toLowerCase());
if (!words.length) {
  console.log(`Có ${Object.keys(icons).length} icon. Dùng: npm run icons -- <từ khóa tiếng Anh>`);
  process.exit(0);
}
const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
for (const w of words) {
  const found = Object.keys(icons)
    .map(kebab)
    .filter((n) => n.includes(w));
  console.log(`${w}: ${found.length ? found.join(', ') : '(không có)'}`);
}
