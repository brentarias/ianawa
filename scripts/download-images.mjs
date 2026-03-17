import { writeFileSync, mkdirSync } from 'fs';
import { basename } from 'path';

const WB = 'https://web.archive.org/web/20241216070029im_/https://www.ianawa.com/wp-content/uploads/2024/11/';
const DEST = 'src/assets/';

// Best-resolution URLs for each unique image
const images = [
  // Logo (already downloaded via PowerShell, but retry for safety)
  'Frame-19.webp',
  // Hero / concert photo
  '581A7285_20211009180358462-1-1536x1024.webp',
  // Gallery photos — largest available resolution
  'A7303281-1.webp',
  'A7309538-1.webp',
  '1969-12-31-06.00.00-3-1.webp',
  'ianawa_kakaneie_1.111.1-1.webp',
  'IMG_20220701_133731_402-1.webp',
  'IMG_20220914_102735_442-1.webp',
  'IMG_20221130_154335_089-1.webp',
  'IMG_20220801_124017_239-1-scaled.webp',
  'FB_IMG_1640838817725-1.webp',
  'IMG_20230815_104811_944-1.webp',
  'IMG-20211223-WA0008.webp',
  'A7E9DDE3-2FFC-4565-8E43-E4A7993EC56C.webp',
  'IMG_20220105_090849_383-2.webp',
  'D6862251-BE46-4664-90BE-B013199B3236.webp',
  'IMG_20211130_114122_060-2.webp',
  'IMG_4741.png',
  'Screenshot_2022-05-20-14-49-51-786_com.google.android.apps_.photos.jpg',
  // Favicon source
  'cropped-Ianawa-Logo-270x270.png',
];

mkdirSync(DEST, { recursive: true });

async function downloadImage(filename) {
  const url = WB + filename;
  try {
    const res = await fetch(url, { redirect: 'follow' });
    if (!res.ok) {
      console.log(`  SKIP ${filename}: HTTP ${res.status}`);
      return false;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    writeFileSync(DEST + filename, buf);
    console.log(`  OK   ${filename} (${(buf.length / 1024).toFixed(0)} KB)`);
    return true;
  } catch (e) {
    console.log(`  ERR  ${filename}: ${e.message}`);
    return false;
  }
}

console.log('Downloading images from Wayback Machine...\n');
let ok = 0, fail = 0;
for (const img of images) {
  const result = await downloadImage(img);
  if (result) ok++; else fail++;
  // Small delay between requests to be polite to the Wayback Machine
  await new Promise(r => setTimeout(r, 500));
}
console.log(`\nDone: ${ok} downloaded, ${fail} failed/skipped`);
