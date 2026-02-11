import OpenAI from "openai";
import * as fs from "fs";
import { SubtitleWord } from "../components/Subtitles";
import { SpeechClient } from "@google-cloud/speech";

async function generateSubtitlesOpenAI(
  audioPath: string,
  fps: number,
  apiKey: string
): Promise<SubtitleWord[]> {
  try {
    const openai = new OpenAI({ apiKey });

    const transcription = await openai.audio.transcriptions.create({
      file: fs.createReadStream(audioPath),
      model: "whisper-1",
      response_format: "verbose_json",
      timestamp_granularities: ["word"],
    });

    const subtitles: SubtitleWord[] = [];
    if (transcription.words) {
      for (const word of transcription.words) {
        subtitles.push({
          text: word.word,
          startFrame: Math.floor(word.start * fps),
          endFrame: Math.floor(word.end * fps),
        });
      }
    }

    return subtitles;
  } catch (error) {
    console.error(`   ⚠️  OpenAI Whisper failed: ${error}`);
    return [];
  }
}

async function generateSubtitlesGoogle(
  audioPath: string,
  fps: number,
  apiKey: string
): Promise<SubtitleWord[]> {
  try {
    const client = new SpeechClient({
      apiKey: apiKey,
    });

    const audioBytes = fs.readFileSync(audioPath).toString("base64");

    const request = {
      audio: {
        content: audioBytes,
      },
      config: {
        encoding: "MP3" as const,
        languageCode: "en-US",
        enableWordTimeOffsets: true,
      },
    };

    const [response] = await client.recognize(request);
    const subtitles: SubtitleWord[] = [];

    if (response.results) {
      for (const result of response.results) {
        if (result.alternatives && result.alternatives[0].words) {
          for (const wordInfo of result.alternatives[0].words) {
            if (wordInfo.startTime && wordInfo.endTime && wordInfo.word) {
              const startSeconds =
                Number(wordInfo.startTime.seconds || 0) +
                Number(wordInfo.startTime.nanos || 0) / 1e9;
              const endSeconds =
                Number(wordInfo.endTime.seconds || 0) +
                Number(wordInfo.endTime.nanos || 0) / 1e9;

              subtitles.push({
                text: wordInfo.word,
                startFrame: Math.floor(startSeconds * fps),
                endFrame: Math.floor(endSeconds * fps),
              });
            }
          }
        }
      }
    }

    return subtitles;
  } catch (error) {
    console.error(`   ⚠️  Google Speech-to-Text failed: ${error}`);
    return [];
  }
}

export async function generateSubtitles(
  audioPath: string,
  fps: number,
  openaiKey?: string,
  googleKey?: string
): Promise<SubtitleWord[]> {
  // Try Google Cloud first if key provided
  if (googleKey && googleKey !== "YOUR_GOOGLE_API_KEY") {
    console.log(`   🔊 Transcribing with Google Speech-to-Text...`);
    return generateSubtitlesGoogle(audioPath, fps, googleKey);
  }

  // Fall back to OpenAI
  if (openaiKey && openaiKey !== "YOUR_OPENAI_API_KEY") {
    console.log(`   🔊 Transcribing with OpenAI Whisper...`);
    return generateSubtitlesOpenAI(audioPath, fps, openaiKey);
  }

  console.log(`   ⚠️  Skipping subtitle generation (no API key)`);
  return [];
}

export async function generateAllSubtitles(
  audioPaths: string[],
  fps: number,
  openaiKey?: string,
  googleKey?: string
): Promise<SubtitleWord[][]> {
  const allSubtitles: SubtitleWord[][] = [];

  for (const audioPath of audioPaths) {
    const subtitles = await generateSubtitles(audioPath, fps, openaiKey, googleKey);
    allSubtitles.push(subtitles);
  }

  return allSubtitles;
}
