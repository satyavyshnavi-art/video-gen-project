# Pre-Rendering Checklist

Use this checklist before running your first render to ensure everything is set up correctly.

## ✅ System Requirements

- [ ] Node.js v18 or higher installed
  ```bash
  node --version
  ```

- [ ] npm installed and working
  ```bash
  npm --version
  ```

- [ ] FFmpeg installed (will be installed by Remotion if not present)
  ```bash
  ffmpeg -version
  ```

## ✅ Project Setup

- [ ] Dependencies installed
  ```bash
  npm list | grep remotion
  # Should show @remotion packages
  ```

- [ ] TypeScript compiles without errors
  ```bash
  npx tsc --noEmit
  # Should complete with no output
  ```

- [ ] Output directory exists
  ```bash
  ls -d output
  # Should show: output
  ```

## ✅ Input Preparation

- [ ] Zip file created with correct structure
  - [ ] Contains `videos/` folder
  - [ ] Contains `audio/` folder

- [ ] Video files are properly named
  - [ ] Named with numbers only (1.mp4, 2.mp4, 3.mp4)
  - [ ] All files are .mp4 format
  - [ ] No gaps in numbering (don't skip numbers)

- [ ] Audio files are properly named
  - [ ] Named with numbers only (1.mp3, 2.mp3, 3.mp3)
  - [ ] All files are .mp3 format
  - [ ] No gaps in numbering

- [ ] File counts match
  - [ ] Same number of .mp4 and .mp3 files
  - [ ] Each video has matching audio (1.mp4 → 1.mp3)

### Quick Check Command

```bash
# Extract and inspect your zip
unzip -l your-input.zip
```

Expected output should show:
```
Archive:  your-input.zip
  Length      Date    Time    Name
---------  ---------- -----   ----
        0  2024-01-01 12:00   videos/
  1234567  2024-01-01 12:00   videos/1.mp4
  1234567  2024-01-01 12:00   videos/2.mp4
        0  2024-01-01 12:00   audio/
   123456  2024-01-01 12:00   audio/1.mp3
   123456  2024-01-01 12:00   audio/2.mp3
```

## ✅ First Run Test

- [ ] Run with a small test input first (2-3 short videos)
- [ ] Verify the command works
  ```bash
  npm run render -- test-input.zip
  ```

- [ ] Check that output is created
  ```bash
  ls -lh output/final-video.mp4
  ```

- [ ] Play the output video to verify quality
  ```bash
  open output/final-video.mp4  # macOS
  ```

## ✅ Common Issues Checklist

If you encounter errors, check these:

- [ ] **"Zip file not found"**
  - Path to zip file is correct
  - File exists at specified location
  - Try using absolute path

- [ ] **"Zip must contain folders"**
  - Folders are named exactly `videos` and `audio`
  - Folders are at the root of the zip (not nested)

- [ ] **"Counts must match"**
  - Count .mp4 files: `unzip -l input.zip | grep "videos/.*\.mp4" | wc -l`
  - Count .mp3 files: `unzip -l input.zip | grep "audio/.*\.mp3" | wc -l`
  - Numbers should be equal

- [ ] **"All files must be named numerically"**
  - Rename files to: 1.mp4, 2.mp4, 3.mp4 (not video1.mp4)
  - No prefixes, suffixes, or extra characters

- [ ] **"Could not read video metadata"**
  - Video files are valid MP4 format
  - Try opening files in a video player first
  - Re-encode problematic videos with FFmpeg

## ✅ Performance Expectations

Expected rendering times (approximate):

| Total Video Duration | Expected Render Time |
|---------------------|---------------------|
| 1 minute            | 1-2 minutes         |
| 5 minutes           | 5-10 minutes        |
| 10 minutes          | 10-20 minutes       |
| 30 minutes          | 30-60 minutes       |

Note: Times vary based on:
- Your CPU speed
- Video resolution (1080p vs 4K)
- Video complexity (motion, effects)
- Number of segments

## ✅ Ready to Render!

Once all items are checked, you're ready to render:

```bash
npm run render -- /path/to/your-input.zip
```

For custom output location:
```bash
npm run render -- /path/to/input.zip /path/to/output.mp4
```

## 📚 Additional Resources

- **Quick Start**: See `QUICKSTART.md` for step-by-step guide
- **Full Documentation**: See `README.md` for detailed information
- **Test Data**: See `create-test-zip.md` for creating test videos
- **Technical Details**: See `IMPLEMENTATION_SUMMARY.md`

Good luck with your video stitching! 🎬
