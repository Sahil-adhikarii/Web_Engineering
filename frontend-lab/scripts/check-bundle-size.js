import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const assetsDirectory = join(process.cwd(), 'dist', 'assets');
const budgetBytes = 250 * 1024;
const javascriptFiles = readdirSync(assetsDirectory).filter((file) => file.endsWith('.js'));

if (javascriptFiles.length === 0) {
  throw new Error('No JavaScript output found in dist/assets.');
}

const oversizedFiles = javascriptFiles
  .map((file) => ({ file, size: statSync(join(assetsDirectory, file)).size }))
  .filter(({ size }) => size > budgetBytes);

if (oversizedFiles.length > 0) {
  for (const { file, size } of oversizedFiles) {
    console.error(`${file} is ${(size / 1024).toFixed(2)} KiB; budget is 250 KiB.`);
  }
  process.exitCode = 1;
} else {
  console.log(`All ${javascriptFiles.length} JavaScript chunks are within the 250 KiB budget.`);
}
