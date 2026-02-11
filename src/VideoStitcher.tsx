import React from "react";
import { staticFile, spring } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { VideoSegment } from "./components/VideoSegment";
import { VideoSegment as VideoSegmentType } from "./utils/types";

// Array of smooth transitions - prioritizing fade and gentle slides for smoothness
const transitions = [
  () => fade(),
  () => fade(),
  () => fade(), // More weight on fade transitions for smoothness
  () => slide({ direction: "from-left" }),
  () => slide({ direction: "from-right" }),
];

// Get random transition with smooth easing
const getRandomTransition = (): any => {
  const randomIndex = Math.floor(Math.random() * transitions.length);
  return transitions[randomIndex]();
};

// Custom smooth timing function using spring
const getSmoothTiming = (durationInFrames: number) => ({
  getDurationInFrames: () => durationInFrames,
  getProgress: ({ frame }: { frame: number }) => {
    return spring({
      frame,
      fps: 30,
      config: {
        damping: 200,
        stiffness: 100,
        mass: 0.5,
      },
    });
  },
});

export const VideoStitcher: React.FC<{
  segments: VideoSegmentType[];
  backgroundMusic?: string;
}> = ({ segments, backgroundMusic }) => {
  const transitionDuration = 20; // Increased to 0.67s for smoother transitions
  const backgroundMusicSrc = backgroundMusic ? staticFile(backgroundMusic) : undefined;

  return (
    <TransitionSeries>
      {segments.map((segment, index) => (
        <React.Fragment key={segment.index}>
          <TransitionSeries.Sequence durationInFrames={segment.duration}>
            <VideoSegment
              videoPath={segment.videoPath}
              audioPath={segment.audioPath}
              subtitles={segment.subtitles}
              backgroundMusicSrc={backgroundMusicSrc}
              segmentDuration={segment.duration}
            />
          </TransitionSeries.Sequence>
          {index < segments.length - 1 && (
            <TransitionSeries.Transition
              presentation={getRandomTransition()}
              timing={getSmoothTiming(transitionDuration)}
            />
          )}
        </React.Fragment>
      ))}
    </TransitionSeries>
  );
};
