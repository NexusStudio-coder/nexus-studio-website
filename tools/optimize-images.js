const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const INPUT_DIR = path.join(__dirname, '..', 'images');
const OUTPUT_DIR = path.join(INPUT_DIR, 'webp');
const SIZES = [1200, 800, 400];
const QUALITY = 80;

async function ensureDir(dir){
  try { await fs.promises.access(dir); } catch(e){ await fs.promises.mkdir(dir, { recursive: true }); }
}

async function processFile(file){
  const ext = path.extname(file).toLowerCase();
  if(!['.jpg','.jpeg','.png'].includes(ext)) return;
  const name = path.basename(file, ext);
  const inputPath = path.join(INPUT_DIR, file);
  for(const w of SIZES){
    const outName = `${name}-${w}.webp`;
    const outPath = path.join(OUTPUT_DIR, outName);
    try{
      await sharp(inputPath).resize({ width: w }).webp({ quality: QUALITY }).toFile(outPath);
      console.log('Written', outPath);
    }catch(err){ console.error('Error processing', inputPath, err.message); }
  }
  // also create a full-size webp
  const fullOut = path.join(OUTPUT_DIR, `${name}.webp`);
  try{ await sharp(inputPath).webp({ quality: QUALITY }).toFile(fullOut); console.log('Written', fullOut); }catch(e){ console.error('Error', e.message); }
}

async function run(){
  await ensureDir(OUTPUT_DIR);
  const files = await fs.promises.readdir(INPUT_DIR);
  const tasks = files.map(f => processFile(f));
  await Promise.all(tasks);
  console.log('Image optimization complete. WebP files are in', OUTPUT_DIR);
}

run().catch(err=>{ console.error(err); process.exit(1); });
