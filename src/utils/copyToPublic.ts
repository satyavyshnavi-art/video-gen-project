import * as fs from "fs";
import * as path from "path";

export function copyFilesToPublic(
  videosFolder: string,
  audioFolder: string,
  extractPath: string
): { publicVideos: string; publicAudio: string } {
  // Create public directory structure
  const publicDir = path.join(process.cwd(), "public");
  const publicVideos = path.join(publicDir, "videos");
  const publicAudio = path.join(publicDir, "audio");

  // Create directories if they don't exist
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  if (!fs.existsSync(publicVideos)) {
    fs.mkdirSync(publicVideos, { recursive: true });
  }
  if (!fs.existsSync(publicAudio)) {
    fs.mkdirSync(publicAudio, { recursive: true });
  }

  // Copy all video files
  const videoFiles = fs.readdirSync(videosFolder);
  videoFiles.forEach((file) => {
    if (file.endsWith(".mp4")) {
      fs.copyFileSync(path.join(videosFolder, file), path.join(publicVideos, file));
    }
  });

  // Copy all audio files
  const audioFiles = fs.readdirSync(audioFolder);
  audioFiles.forEach((file) => {
    if (file.endsWith(".mp3")) {
      fs.copyFileSync(path.join(audioFolder, file), path.join(publicAudio, file));
    }
  });

  return { publicVideos, publicAudio };
}

export function cleanupPublic() {
  const publicDir = path.join(process.cwd(), "public");
  if (fs.existsSync(publicDir)) {
    fs.rmSync(publicDir, { recursive: true, force: true });
  }
}
