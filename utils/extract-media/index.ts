import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sizeOf from 'image-size';
import ffmpeg from 'fluent-ffmpeg';
import ffprobeStatic from 'ffprobe-static';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

ffmpeg.setFfprobePath(ffprobeStatic.path);

// Change this to your media folder
const dir = process.cwd();
// File type filters
const imageExts = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
const videoExts = ['.mp4', '.mov', '.mkv', '.webm', '.avi'];

const media = [];

const getVideoDimensions = (filePath) =>
  new Promise((resolve, reject) => {
    ffmpeg.ffprobe(filePath, (err, metadata) => {
      if (err) return reject(err);
      const stream = metadata.streams.find(s => s.width && s.height);
      if (!stream) return reject(new Error('No video stream found'));
      resolve({ width: stream.width, height: stream.height });
    });
  });


function pbcopy(data) {
    var proc = require('child_process').spawn('pbcopy'); 
    proc.stdin.write(data); proc.stdin.end();
}

(async () => {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const name = path.basename(file);
    const filePath = path.join(dir, file);

    try {
      if (imageExts.includes(ext)) {
        const { width, height } = sizeOf(fs.readFileSync(filePath));
        if (width && height) {
          media.push({
            name,
            type: 'image',
            aspectRatio: +(width / height).toFixed(3),
          });
        }
      } else if (videoExts.includes(ext)) {
        const { width, height } = await getVideoDimensions(filePath);
        if (width && height) {
          media.push({
            name,
            type: 'video',
            aspectRatio: +(width / height).toFixed(3),
          });
        }
      }
    } catch (err) {
      console.warn(`Skipping ${file}: ${err.message}`);
    }
  }

  console.log('const media =', JSON.stringify(media, null, 2), ';');
  pbcopy(`const media = ${JSON.stringify(media, null, 2)};` )

})();

