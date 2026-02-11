import React from "react";
import { Composition } from "remotion";
import { VideoStitcher } from "./VideoStitcher";
import { VideoSegment } from "./utils/types";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VideoStitcher"
        component={VideoStitcher}
        durationInFrames={300} // Default, will be overridden
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          segments: [] as VideoSegment[],
          backgroundMusic: undefined as string | undefined,
        }}
        calculateMetadata={({ props }) => {
          const { segments } = props;
          const transitionDuration = 20; // 0.67s smooth spring-based transitions
          const totalTransitions = Math.max(0, segments.length - 1) * transitionDuration;
          const totalSegmentDuration = segments.reduce((sum, seg) => sum + seg.duration, 0);
          const totalDuration = totalSegmentDuration + totalTransitions;

          return {
            durationInFrames: totalDuration,
            props,
          };
        }}
      />
    </>
  );
};
