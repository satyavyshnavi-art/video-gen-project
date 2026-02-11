import React from "react";
import { Video, Audio, AbsoluteFill, staticFile, useVideoConfig, useCurrentFrame, interpolate } from "remotion";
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
  const frame = useCurrentFrame();

  // Extract filename from full path
  const videoFilename = getFilename(videoPath);
  const audioFilename = getFilename(audioPath);

  // Use staticFile to reference files from public directory
  const videoSrc = staticFile(`videos/${videoFilename}`);
  const audioSrc = staticFile(`audio/${audioFilename}`);

  // Trim last 1 second from audio
  const trimDuration = fps; // 1 second in frames
  const audioEndFrame = Math.max(0, segmentDuration - trimDuration);

  // Smooth fade-in and fade-out for audio (0.5 seconds each)
  const fadeDuration = Math.floor(fps * 0.5); // 0.5 seconds
  const audioVolume = interpolate(
    frame,
    [0, fadeDuration, audioEndFrame - fadeDuration, audioEndFrame],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Smooth opacity for video (subtle fade-in)
  const videoOpacity = interpolate(
    frame,
    [0, fadeDuration / 2],
    [0.95, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: videoOpacity }}>
        <Video src={videoSrc} muted />
      </AbsoluteFill>
      <Audio src={audioSrc} endAt={audioEndFrame} volume={audioVolume} />
      {backgroundMusicSrc && (
        <Audio src={backgroundMusicSrc} volume={0.15} loop />
      )}
      {subtitles.length > 0 && <Subtitles subtitles={subtitles} />}
    </AbsoluteFill>
  );
};
