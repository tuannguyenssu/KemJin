// Tra cứu tên icon Lucide theo từ khóa tiếng Anh.
// Dùng: npm run icons -- sleep coffee phone

import { icons } from 'lucide-react';
<<<<<<< HEAD
import brands from '../src/brands.json';
=======
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0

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
<<<<<<< HEAD
  // Logo thương hiệu đã có (thêm mới: npm run brands -- add <tên>)
  const logos = Object.entries(brands).filter(([k, b]) => k.includes(w) || b.title.toLowerCase().includes(w));
  if (logos.length) console.log(`  logo: ${logos.map(([k]) => `brand:${k}`).join(', ')}`);
=======
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
}
