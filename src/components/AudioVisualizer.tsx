// src/components/AudioVisualizer.tsx

import React from "react";

type AudioVisualizerProps = {
  bars?: number;
  height?: number;
};

/**
 * Simple Audio Visualizer Component
 * (Practice component for Git workflow)
 */
export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  bars = 20,
  height = 80,
}) => {
  const visualBars = new Array(bars).fill(0);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: "4px",
        height: `${height}px`,
      }}
    >
      {visualBars.map((_, index) => (
        <div
          key={index}
          style={{
            width: "6px",
            backgroundColor: "#4f46e5",
            height: `${Math.random() * height}px`,
            borderRadius: "2px",
          }}
        />
      ))}
    </div>
  );
};
