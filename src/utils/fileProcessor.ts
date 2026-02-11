import * as fs from "fs";
import * as path from "path";

export interface MatchedFile {
  index: number;
  videoPath: string;
  audioPath: string;
}

export function matchFiles(videosFolder: string, audioFolder: string): MatchedFile[] {
  // Read directory contents
  const videoFiles = fs.readdirSync(videosFolder).filter((f) => f.endsWith(".mp4"));
  const audioFiles = fs.readdirSync(audioFolder).filter((f) => f.endsWith(".mp3"));

  // Validate counts match
  if (videoFiles.length !== audioFiles.length) {
    throw new Error(
      `Found ${videoFiles.length} videos but ${audioFiles.length} audio files. Counts must match.`
    );
  }

  if (videoFiles.length === 0) {
    throw new Error("No video files found in videos/ folder");
  }

  // Extract numeric indices and create maps
  const videoMap = new Map<number, string>();
  const audioMap = new Map<number, string>();

  const numericRegex = /^(\d+)\.(mp4|mp3)$/;

  for (const videoFile of videoFiles) {
    const match = videoFile.match(numericRegex);
    if (!match) {
      throw new Error(
        `All files must be named numerically (1.mp4, 2.mp3, etc.). Invalid: ${videoFile}`
      );
    }
    const index = parseInt(match[1], 10);
    if (videoMap.has(index)) {
      throw new Error(`Duplicate video index found: ${index}`);
    }
    videoMap.set(index, path.join(videosFolder, videoFile));
  }

  for (const audioFile of audioFiles) {
    const match = audioFile.match(numericRegex);
    if (!match) {
      throw new Error(
        `All files must be named numerically (1.mp4, 2.mp3, etc.). Invalid: ${audioFile}`
      );
    }
    const index = parseInt(match[1], 10);
    if (audioMap.has(index)) {
      throw new Error(`Duplicate audio index found: ${index}`);
    }
    audioMap.set(index, path.join(audioFolder, audioFile));
  }

  // Validate matching indices
  const videoIndices = Array.from(videoMap.keys()).sort((a, b) => a - b);
  const audioIndices = Array.from(audioMap.keys()).sort((a, b) => a - b);

  for (const videoIndex of videoIndices) {
    if (!audioMap.has(videoIndex)) {
      throw new Error(`Video ${videoIndex}.mp4 has no matching audio file`);
    }
  }

  for (const audioIndex of audioIndices) {
    if (!videoMap.has(audioIndex)) {
      throw new Error(`Audio ${audioIndex}.mp3 has no matching video file`);
    }
  }

  // Create matched pairs sorted by index
  const matched: MatchedFile[] = videoIndices.map((index) => ({
    index,
    videoPath: videoMap.get(index)!,
    audioPath: audioMap.get(index)!,
  }));

  return matched;
}
