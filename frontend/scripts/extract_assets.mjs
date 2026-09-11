import sharp from 'sharp';
import path from 'path';

const refPath = '/Users/khushi/.gemini/antigravity-ide/brain/b47fd1bf-e63e-4dd3-bc08-4cc752ed0d49/reference_design.png';
const outDir = '/Users/khushi/Smart Education/public/assets';

async function extract() {
  const metadata = await sharp(refPath).metadata();
  console.log('Source metadata:', metadata.width, 'x', metadata.height);

  // 1. Hero arch and scenery: spans from approx x: 610 to 1536, y: 0 to 470
  await sharp(refPath)
    .extract({ left: 610, top: 0, width: 1536 - 610, height: 470 })
    .toFile(path.join(outDir, 'hero_arch.png'));
  console.log('Extracted hero_arch.png');

  // 2. Avatar
  await sharp(refPath)
    .extract({ left: 1280, top: 18, width: 44, height: 44 })
    .toFile(path.join(outDir, 'avatar.png'));
  console.log('Extracted avatar.png');

  // 3. Foliage card
  await sharp(refPath)
    .extract({ left: 1325, top: 475, width: 165, height: 275 })
    .toFile(path.join(outDir, 'foliage_banner.png'));
  console.log('Extracted foliage_banner.png');

  // 4. Course thumbnails (approx y: 825 to 905)
  // Course 1: Sampling
  await sharp(refPath)
    .extract({ left: 244, top: 825, width: 205, height: 68 })
    .toFile(path.join(outDir, 'course_sampling.png'));

  // Course 2: River
  await sharp(refPath)
    .extract({ left: 461, top: 825, width: 205, height: 68 })
    .toFile(path.join(outDir, 'course_python.png'));

  // Course 3: Team
  await sharp(refPath)
    .extract({ left: 680, top: 825, width: 205, height: 68 })
    .toFile(path.join(outDir, 'course_quality.png'));

  // Course 4: Mobile / Field
  await sharp(refPath)
    .extract({ left: 897, top: 825, width: 205, height: 68 })
    .toFile(path.join(outDir, 'course_sdg.png'));

  // 5. Dome watermark (bottom left)
  await sharp(refPath)
    .extract({ left: 0, top: 700, width: 220, height: 324 })
    .toFile(path.join(outDir, 'parliament_watermark.png'));

  console.log('All crops completed successfully!');
}

extract().catch(console.error);
