const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const jpgs = fs.readdirSync(dir).filter(f => f.match(/\.(jpg|jpeg)$/i));

let totalBefore = 0;
let totalAfter = 0;

(async () => {
  console.log(`\nOptimizing ${jpgs.length} images to WebP...\n`);

  for (const file of jpgs) {
    const input = path.join(dir, file);
    const output = path.join(dir, file.replace(/\.(jpg|jpeg)$/i, '.webp'));

    const before = fs.statSync(input).size;
    totalBefore += before;

    await sharp(input)
      .webp({ quality: 82, effort: 6 })
      .toFile(output);

    const after = fs.statSync(output).size;
    totalAfter += after;

    const saving = (((before - after) / before) * 100).toFixed(0);
    console.log(`  ✓ ${file.padEnd(45)} ${(before/1024).toFixed(0).padStart(5)}KB → ${(after/1024).toFixed(0).padStart(5)}KB  (-${saving}%)`);
  }

  console.log(`\n  Total: ${(totalBefore/1024/1024).toFixed(1)}MB → ${(totalAfter/1024/1024).toFixed(1)}MB  (saved ${((totalBefore-totalAfter)/1024/1024).toFixed(1)}MB)\n`);
})();
