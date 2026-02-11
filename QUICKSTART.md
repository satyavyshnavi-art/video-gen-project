# Quick Start Guide

Get your video stitching application running in 3 steps!

## Prerequisites Check

```bash
# Check Node.js (need v18+)
node --version

# Check npm
npm --version
```

## Step 1: Verify Installation

Dependencies are already installed. Verify everything is ready:

```bash
# Check TypeScript compilation
npx tsc --noEmit
```

Expected output: No errors ✅

## Step 2: Prepare Your Input

Create a zip file with this structure:

```
your-input.zip
├── videos/
│   ├── 1.mp4
│   ├── 2.mp4
│   └── 3.mp4
└── audio/
    ├── 1.mp3
    ├── 2.mp3
    └── 3.mp3
```

**Important:**
- Files MUST be named with numbers (1, 2, 3, etc.)
- Videos must be `.mp4` format
- Audio must be `.mp3` format
- Each video needs a matching audio file

### Option A: Use Your Own Files

```bash
mkdir -p my_input/videos my_input/audio

# Copy your files with numeric names
cp video1.mp4 my_input/videos/1.mp4
cp video2.mp4 my_input/videos/2.mp4
cp audio1.mp3 my_input/audio/1.mp3
cp audio2.mp3 my_input/audio/2.mp3

# Create zip
cd my_input && zip -r ../my_input.zip . && cd ..
```

### Option B: Create Test Files with FFmpeg

See `create-test-zip.md` for detailed instructions on creating test videos and audio.

## Step 3: Render Your Video

```bash
npm run render -- /path/to/your-input.zip
```

Example:
```bash
npm run render -- my_input.zip
```

### What to Expect

You'll see:
```
🎬 Starting video stitching process...
📦 Input zip: /path/to/input.zip
📹 Output video: /path/to/output/final-video.mp4

📂 Extracting zip file...
✅ Extracted to: /path/to/temp/extract_123456789

🔗 Matching video and audio files...
✅ Found 3 matched pairs

⏱️  Getting video durations...
✅ Retrieved metadata for all videos

📊 Video statistics:
   - Segments: 3
   - Total duration: 15.50s (465 frames)
   - Transitions: 2 × 0.5s

🔨 Bundling Remotion project...
✅ Bundled to: /tmp/.remotion/bundle-xyz

🎯 Selecting composition...
✅ Composition: VideoStitcher (465 frames)

🎥 Rendering video...
   This may take several minutes...
   Progress: 100.0% | Rendered: 465/465 | Encoded: 465

✅ Rendering complete!
📹 Output saved to: /path/to/output/final-video.mp4

🧹 Cleaning up temporary files...
✅ Cleanup complete

🎉 Video stitching complete!
```

## Step 4: View Your Output

The final video is saved to: `output/final-video.mp4`

```bash
# On macOS
open output/final-video.mp4

# On Linux
xdg-open output/final-video.mp4

# On Windows (PowerShell)
start output/final-video.mp4
```

## Troubleshooting

### "Zip file not found"
- Check the path to your zip file
- Use absolute path if relative path doesn't work
- Example: `npm run render -- ~/Desktop/input.zip`

### "Zip must contain 'videos/' and 'audio/' folders"
- Ensure your zip has both folders
- Check folder names are exactly `videos` and `audio` (lowercase)

### "Counts must match"
- You need the same number of .mp4 and .mp3 files
- Check: `1.mp4` needs `1.mp3`, `2.mp4` needs `2.mp3`, etc.

### "All files must be named numerically"
- Files must be named like: `1.mp4`, `2.mp4`, `1.mp3`, `2.mp3`
- Not allowed: `video1.mp4`, `clip_1.mp4`, `audio-1.mp3`

### Rendering is slow
- This is normal! Video rendering is CPU-intensive
- A 3-minute video might take 5-10 minutes to render
- Progress is shown - just be patient

## Custom Output Path

Save to a specific location:

```bash
npm run render -- input.zip ~/Desktop/my-video.mp4
```

## Need Help?

1. Read `README.md` for detailed documentation
2. Check `IMPLEMENTATION_SUMMARY.md` for technical details
3. See `create-test-zip.md` for test data creation

## Quick Reference

```bash
# Basic render
npm run render -- input.zip

# Custom output
npm run render -- input.zip output.mp4

# Check TypeScript
npx tsc --noEmit

# View package info
npm list
```

Happy video stitching! 🎬✨
