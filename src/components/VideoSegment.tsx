import React from "react";
import { Video, Audio, AbsoluteFill, staticFile, useVideoConfig } from "remotion";
import { Subtitles, SubtitleWord } from "./Subtitles";

// Extract filename from path (works in browser)
const getFilename = (fullPath: string): string => {
  return fullPath.split("/").pop() || fullPath;
};

export const VideoSegment: React.FC<{
  videoPath: string;
  audioPath: string;
  subtitles?: SubtitleWord[];
  backgroundMusicSrc?: string;
  segmentDuration: number; // Total duration of this segment in frames
}> = ({ videoPath, audioPath, subtitles = [], backgroundMusicSrc, segmentDuration }) => {
  const { fps } = useVideoConfig();

  // Extract filename from full path
  const videoFilename = getFilename(videoPath);
  const audioFilename = getFilename(audioPath);

  // Use staticFile to reference files from public directory
  const videoSrc = staticFile(`videos/${videoFilename}`);
  const audioSrc = staticFile(`audio/${audioFilename}`);

  // Trim last 1 second from audio
  const trimDuration = fps; // 1 second in frames
  const audioEndFrame = Math.max(0, segmentDuration - trimDuration);

  return (
    <AbsoluteFill>
      <Video src={videoSrc} muted />
      <Audio src={audioSrc} endAt={audioEndFrame} />
      {backgroundMusicSrc && (
        <Audio src={backgroundMusicSrc} volume={0.15} loop />
      )}
      {subtitles.length > 0 && <Subtitles subtitles={subtitles} />}
    </AbsoluteFill>
  );
};
