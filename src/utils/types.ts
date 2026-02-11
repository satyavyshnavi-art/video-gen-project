import { SubtitleWord } from "../components/Subtitles";

export interface VideoSegment {
  videoPath: string;
  audioPath: string;
  index: number;
  duration: number; // in frames
  subtitles?: SubtitleWord[]; // Optional subtitles
}

export interface ProcessingResult {
  segments: VideoSegment[];
  totalDuration: number; // in frames
  fps: number;
}
