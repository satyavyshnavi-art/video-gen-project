// src/utils/videoEditor.ts

/**
 * Simple video editor helper
 * (Practice file to learn git pushing)
 */

export type VideoClip = {
  id: number;
  filename: string;
  duration: number; // seconds
};

/**
 * Calculate total duration of clips
 */
export const getTotalDuration = (clips: VideoClip[]): number => {
  return clips.reduce((total, clip) => total + clip.duration, 0);
};

/**
 * Rename video file safely
 */
export const renameVideoFile = (name: string): string => {
  return name.replace(/\s+/g, "_").toLowerCase();
};

/**
 * Fake processing function (for practice)
 */
export const processVideo = async (filename: string) => {
  console.log(`Processing video: ${filename}`);
  return {
    status: "success",
    output: `processed_${filename}`,
  };
};
