import { getVideoMetadata } from "@remotion/renderer";

export async function getVideoDurationInFrames(
  videoPath: string,
  fps: number
): Promise<number> {
  try {
    const metadata = await getVideoMetadata(videoPath);
    const durationInSeconds = metadata.durationInSeconds;
    if (durationInSeconds === null || durationInSeconds === undefined) {
      throw new Error(`Invalid duration for video: ${videoPath}`);
    }
    const durationInFrames = Math.ceil(durationInSeconds * fps);
    return durationInFrames;
  } catch (error) {
    throw new Error(`Could not read video metadata for: ${videoPath}`);
  }
}

export async function getAllVideoDurations(
  videoPaths: string[],
  fps: number
): Promise<number[]> {
  // Use Promise.all for parallel processing
  return Promise.all(videoPaths.map((path) => getVideoDurationInFrames(path, fps)));
}
