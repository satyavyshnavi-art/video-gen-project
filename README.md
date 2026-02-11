# Remotion Video Stitching Application

A CLI application built with Remotion that stitches multiple video/audio pairs together with smooth fade transitions.

## Features

- ✅ Accepts zip files containing matched video and audio files
- ✅ Automatically matches files by numeric names (1.mp4 ↔ 1.mp3, 2.mp4 ↔ 2.mp3)
- ✅ Combines audio with corresponding video
- ✅ Stitches videos together with 0.5s fade transitions
- ✅ Renders high-quality H.264 output video
- ✅ Comprehensive error handling and validation

## Prerequisites

- Node.js v18 or higher
- npm or yarn
- FFmpeg (installed automatically by Remotion)

## Installation

```bash
npm install
```

## Usage

### Basic Usage

```bash
npm run render -- /path/to/input.zip
```

This will create `output/final-video.mp4` in the project directory.

### Custom Output Path

```bash
npm run render -- /path/to/input.zip /path/to/output.mp4
```

## Input Format

Your zip file must have the following structure:

```
input.zip
├── videos/
│   ├── 1.mp4
│   ├── 2.mp4
│   └── 3.mp4
└── audio/
    ├── 1.mp3
    ├── 2.mp3
    └── 3.mp3
```

**Requirements:**
- Files must be named with numeric indices (1, 2, 3, etc.)
- Video files must be `.mp4` format
- Audio files must be `.mp3` format
- Each video must have a matching audio file with the same index
- Files will be stitched in numerical order

## How It Works

1. **Extraction**: Unzips the input file to a temporary directory
2. **Matching**: Pairs video and audio files by numeric index
3. **Metadata**: Extracts duration information from all videos
4. **Composition**: Creates a Remotion composition with TransitionSeries
5. **Rendering**: Renders the final video with fade transitions
6. **Cleanup**: Removes temporary files

## Output Specifications

- **Codec**: H.264
- **Frame Rate**: 30 fps
- **Resolution**: 1920x1080 (matches input video)
- **Pixel Format**: yuv420p
- **Quality**: CRF 23 (high quality)
- **Transition Duration**: 0.5 seconds (15 frames)

## Error Handling

The application validates:
- Zip file existence and readability
- Correct folder structure (videos/ and audio/)
- Matching file counts
- Numeric file naming
- No duplicate indices
- Valid video metadata

Common error messages:
- `Zip file not found at path: {path}`
- `Zip must contain 'videos/' and 'audio/' folders`
- `Found {n} videos but {m} audio files. Counts must match.`
- `All files must be named numerically (1.mp4, 2.mp3, etc.)`
- `Could not read video metadata for: {filename}`

## Project Structure

```
src/
├── Root.tsx                    # Remotion entry point
├── VideoStitcher.tsx           # Main composition with transitions
├── components/
│   └── VideoSegment.tsx        # Single video+audio segment
├── utils/
│   ├── types.ts                # TypeScript interfaces
│   ├── zipExtractor.ts         # Extract and validate zip
│   ├── fileProcessor.ts        # Match audio/video by number
│   └── videoMetadata.ts        # Get video durations
└── cli/
    └── render.ts               # CLI rendering script
```

## Development

Check TypeScript compilation:
```bash
npx tsc --noEmit
```

## Troubleshooting

**"Could not read video metadata"**
- Ensure video files are valid MP4 files
- Check that FFmpeg is installed

**"Counts must match"**
- Verify you have the same number of .mp4 and .mp3 files
- Check that all files follow the numeric naming convention

**Rendering is slow**
- This is normal for video rendering
- Time depends on total video length and system specs
- Progress is shown during rendering

## License

ISC
