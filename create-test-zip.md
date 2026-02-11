# Creating a Test Zip File

To test the application, you need to create a zip file with the correct structure.

## Method 1: Using the Command Line

```bash
# Create test directories
mkdir -p test_input/videos test_input/audio

# Add your video files
cp /path/to/video1.mp4 test_input/videos/1.mp4
cp /path/to/video2.mp4 test_input/videos/2.mp4
cp /path/to/video3.mp4 test_input/videos/3.mp4

# Add your audio files
cp /path/to/audio1.mp3 test_input/audio/1.mp3
cp /path/to/audio2.mp3 test_input/audio/2.mp3
cp /path/to/audio3.mp3 test_input/audio/3.mp3

# Create the zip file
cd test_input
zip -r ../test.zip videos/ audio/
cd ..

# Now run the render
npm run render -- test.zip
```

## Method 2: Using FFmpeg to Create Test Videos

If you don't have test videos, you can create simple ones with FFmpeg:

```bash
# Create test directories
mkdir -p test_input/videos test_input/audio

# Create 3 simple test videos (5 seconds each, with different colors)
ffmpeg -f lavfi -i color=c=red:s=1920x1080:d=5 -vf "drawtext=text='Video 1':fontsize=72:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2" -pix_fmt yuv420p test_input/videos/1.mp4
ffmpeg -f lavfi -i color=c=green:s=1920x1080:d=5 -vf "drawtext=text='Video 2':fontsize=72:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2" -pix_fmt yuv420p test_input/videos/2.mp4
ffmpeg -f lavfi -i color=c=blue:s=1920x1080:d=5 -vf "drawtext=text='Video 3':fontsize=72:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2" -pix_fmt yuv420p test_input/videos/3.mp4

# Create 3 simple test audio files (5 seconds each, sine wave at different frequencies)
ffmpeg -f lavfi -i "sine=frequency=440:duration=5" test_input/audio/1.mp3
ffmpeg -f lavfi -i "sine=frequency=554:duration=5" test_input/audio/2.mp3
ffmpeg -f lavfi -i "sine=frequency=659:duration=5" test_input/audio/3.mp3

# Create the zip file
cd test_input
zip -r ../test.zip videos/ audio/
cd ..

# Clean up temporary directory
rm -rf test_input

# Now run the render
npm run render -- test.zip
```

## Expected Output

After running the render, you should see:
1. Progress messages showing extraction, matching, and rendering
2. A progress bar during video rendering
3. Final output saved to `output/final-video.mp4`

The final video should:
- Contain all 3 segments in order (1, 2, 3)
- Have 0.5-second fade transitions between segments
- Total duration: ~15.5 seconds (3 × 5s + 2 × 0.5s transitions)
- Include the audio from each segment synced with its video
