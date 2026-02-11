import React from "react";
import { staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { VideoSegment } from "./components/VideoSegment";
import { VideoSegment as VideoSegmentType } from "./utils/types";

// Array of smooth transitions to randomly choose from
const transitions = [
  () => fade(),
  () => slide({ direction: "from-left" }),
  () => slide({ direction: "from-right" }),
  () => slide({ direction: "from-top" }),
  () => slide({ direction: "from-bottom" }),
  () => wipe({ direction: "from-left" }),
  () => wipe({ direction: "from-right" }),
  () => flip({ direction: "from-left" }),
  () => flip({ direction: "from-right" }),
];

// Get random transition (returns any to avoid TypeScript union issues)
const getRandomTransition = (): any => {
  const randomIndex = Math.floor(Math.random() * transitions.length);
  return transitions[randomIndex]();
};

export const VideoStitcher: React.FC<{
  segments: VideoSegmentType[];
  backgroundMusic?: string;
}> = ({ segments, backgroundMusic }) => {
  const transitionDuration = 10; // 0.33s smooth transition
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
              timing={linearTiming({ durationInFrames: transitionDuration })}
            />
          )}
        </React.Fragment>
      ))}
    </TransitionSeries>
  );
};
