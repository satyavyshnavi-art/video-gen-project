import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import * as path from "path";
import * as fs from "fs";
import * as dotenv from "dotenv";
import { extractZip } from "../utils/zipExtractor";
import { matchFiles } from "../utils/fileProcessor";
import { getAllVideoDurations } from "../utils/videoMetadata";
import { VideoSegment } from "../utils/types";
import { generateAllSubtitles } from "../utils/subtitleGenerator";

// Load environment variables from .env file
dotenv.config();

// Helper to copy files to public directory for webpack serving
function copyToPublic(videosFolder: string, audioFolder: string) {
  const publicDir = path.join(process.cwd(), "public");
  const publicVideos = path.join(publicDir, "videos");
  const publicAudio = path.join(publicDir, "audio");

  // Create directories
  if (fs.existsSync(publicDir)) {
    fs.rmSync(publicDir, { recursive: true, force: true });
  }
  fs.mkdirSync(publicVideos, { recursive: true });
  fs.mkdirSync(publicAudio, { recursive: true });

  // Copy video files
  const videoFiles = fs.readdirSync(videosFolder).filter((f) => f.endsWith(".mp4"));
  videoFiles.forEach((file) => {
    fs.copyFileSync(path.join(videosFolder, file), path.join(publicVideos, file));
  });

  // Copy audio files
  const audioFiles = fs.readdirSync(audioFolder).filter((f) => f.endsWith(".mp3"));
  audioFiles.forEach((file) => {
    fs.copyFileSync(path.join(audioFolder, file), path.join(publicAudio, file));
  });

  return { publicVideos, publicAudio };
}

const FPS = 30;

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error("Usage: npm run render -- <zip-path> [output-path]");
    process.exit(1);
  }

  const zipPath = path.resolve(args[0]);
  const outputPath = args[1]
    ? path.resolve(args[1])
    : path.join(process.cwd(), "output", "final-video.mp4");

  console.log("🎬 Starting video stitching process...");
  console.log(`📦 Input zip: ${zipPath}`);
  console.log(`📹 Output video: ${outputPath}`);

  try {
    // Step 1: Extract zip
    console.log("\n📂 Extracting zip file...");
    const { videosFolder, audioFolder, extractPath } = extractZip(zipPath);
    console.log(`✅ Extracted to: ${extractPath}`);

    // Step 2: Match files
    console.log("\n🔗 Matching video and audio files...");
    const matchedFiles = matchFiles(videosFolder, audioFolder);
    console.log(`✅ Found ${matchedFiles.length} matched pairs`);

    // Step 3: Copy files to public directory for webpack serving
    console.log("\n📋 Copying files to public directory...");
    const { publicVideos, publicAudio } = copyToPublic(videosFolder, audioFolder);
    console.log(`✅ Files copied to public/`);

    // Step 4: Get video durations (using original extracted files)
    console.log("\n⏱️  Getting video durations...");
    const videoPaths = matchedFiles.map((m) => m.videoPath);
    const durations = await getAllVideoDurations(videoPaths, FPS);
    console.log(`✅ Retrieved metadata for all videos`);

    // Step 5: Generate subtitles (optional - requires API key)
    console.log("\n📝 Generating subtitles...");
    const openaiApiKey = process.env.OPENAI_API_KEY;
    const googleApiKey = process.env.GOOGLE_API_KEY;
    const audioPaths = matchedFiles.map((m) => m.audioPath);
    const allSubtitles = await generateAllSubtitles(audioPaths, FPS, openaiApiKey, googleApiKey);
    if ((googleApiKey && googleApiKey !== "YOUR_GOOGLE_API_KEY") ||
        (openaiApiKey && openaiApiKey !== "YOUR_OPENAI_API_KEY")) {
      console.log(`✅ Subtitles generated for all segments`);
    } else {
      console.log(`⚠️  Skipping subtitles (set GOOGLE_API_KEY or OPENAI_API_KEY to enable)`);
    }

    // Step 6: Download/setup background music
    const backgroundMusicPath = path.join(process.cwd(), "public", "background-music.mp3");
    let backgroundMusic: string | undefined;
    if (fs.existsSync(backgroundMusicPath)) {
      backgroundMusic = "background-music.mp3";
      console.log(`\n🎵 Using background music: ${backgroundMusicPath}`);
    } else {
      console.log(`\n⚠️  No background music found at: ${backgroundMusicPath}`);
      console.log(`   Download a free track and save it there to add background music`);
    }

    // Step 7: Create segments with public directory paths
    const segments: VideoSegment[] = matchedFiles.map((match, i) => ({
      videoPath: path.join(publicVideos, path.basename(match.videoPath)),
      audioPath: path.join(publicAudio, path.basename(match.audioPath)),
      index: match.index,
      duration: durations[i],
      subtitles: allSubtitles[i],
    }));

    const totalDuration = segments.reduce((sum, seg) => sum + seg.duration, 0);
    const transitionDuration = 10;
    const totalTransitions = Math.max(0, segments.length - 1) * transitionDuration;
    const finalDuration = totalDuration + totalTransitions;

    console.log(`\n📊 Video statistics:`);
    console.log(`   - Segments: ${segments.length}`);
    console.log(`   - Total duration: ${(finalDuration / FPS).toFixed(2)}s (${finalDuration} frames)`);
    console.log(`   - Random smooth transitions: ${segments.length - 1} × 0.33s`);

    // Step 5: Bundle Remotion project
    console.log("\n🔨 Bundling Remotion project...");
    const bundleLocation = await bundle({
      entryPoint: path.join(process.cwd(), "src", "index.tsx"),
      webpackOverride: (config) => config,
    });
    console.log(`✅ Bundled to: ${bundleLocation}`);

    // Step 8: Select composition
    console.log("\n🎯 Selecting composition...");
    const composition = await selectComposition({
      serveUrl: bundleLocation,
      id: "VideoStitcher",
      inputProps: { segments, backgroundMusic },
    });
    console.log(`✅ Composition: ${composition.id} (${composition.durationInFrames} frames)`);

    // Step 7: Render video
    console.log("\n🎥 Rendering video...");
    console.log("   This may take several minutes depending on video length...");

    // Ensure output directory exists
    const outputDir = path.dirname(outputPath);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    await renderMedia({
      composition,
      serveUrl: bundleLocation,
      codec: "h264",
      outputLocation: outputPath,
      inputProps: { segments, backgroundMusic },
      chromiumOptions: {
        disableWebSecurity: true,
      },
      crf: 28, // Higher = faster encoding, lower quality
      x264Preset: "ultrafast", // Fastest encoding preset
      concurrency: null, // Use all CPU cores
      onProgress: ({ progress, renderedFrames, encodedFrames }) => {
        const percent = (progress * 100).toFixed(1);
        process.stdout.write(
          `\r   Progress: ${percent}% | Rendered: ${renderedFrames}/${composition.durationInFrames} | Encoded: ${encodedFrames}`
        );
      },
    });

    console.log("\n\n✅ Rendering complete!");
    console.log(`📹 Output saved to: ${outputPath}`);

    // Cleanup temp and public directories
    console.log("\n🧹 Cleaning up temporary files...");
    fs.rmSync(extractPath, { recursive: true, force: true });
    const publicDir = path.join(process.cwd(), "public");
    if (fs.existsSync(publicDir)) {
      fs.rmSync(publicDir, { recursive: true, force: true });
    }
    console.log("✅ Cleanup complete");

    console.log("\n🎉 Video stitching complete!");
  } catch (error) {
    console.error("\n❌ Error:", error instanceof Error ? error.message : error);

    // Cleanup on error
    const publicDir = path.join(process.cwd(), "public");
    if (fs.existsSync(publicDir)) {
      fs.rmSync(publicDir, { recursive: true, force: true });
    }

    process.exit(1);
  }
}

main();
