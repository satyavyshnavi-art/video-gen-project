import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

export interface SubtitleWord {
  text: string;
  startFrame: number;
  endFrame: number;
}

export const Subtitles: React.FC<{
  subtitles: SubtitleWord[];
}> = ({ subtitles }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Find the current subtitle
  const currentSubtitle = subtitles.find(
    (sub) => frame >= sub.startFrame && frame < sub.endFrame
  );

  if (!currentSubtitle) {
    return null;
  }

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 100,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          padding: "15px 30px",
          borderRadius: 10,
          maxWidth: width * 0.9,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: "Arial, sans-serif",
            fontSize: 48,
            fontWeight: "bold",
            color: "white",
            textShadow: "2px 2px 4px rgba(0, 0, 0, 0.8)",
            lineHeight: 1.4,
          }}
        >
          {currentSubtitle.text}
        </span>
      </div>
    </AbsoluteFill>
  );
};
