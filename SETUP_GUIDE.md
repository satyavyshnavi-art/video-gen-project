# Setup Guide - Subtitles & Background Music

## ✅ What's New

Your video stitcher now includes:
1. **Auto-generated subtitles** from audio (word-by-word timing)
2. **Background music** (educational/ambient)
3. **Audio trimming** (last 1 second removed to avoid gaps)
4. **Video audio muting** (only your separate audio plays)

## 🎵 Step 1: Add Background Music (Required)

### Download Free Educational Background Music

1. Go to one of these sites:
   - **YouTube Audio Library**: https://studio.youtube.com/channel/UC4eYXhJI4-7wSWc8UNRwD4A/music
   - **Pixabay**: https://pixabay.com/music/search/educational/
   - **Free Music Archive**: https://freemusicarchive.org/

2. Download an educational/ambient track (MP3 format)
   - Look for: "ambient", "educational", "calm", "study music"
   - Recommended: 2-5 minutes long (will loop automatically)

3. Save it as: `/Users/vyshanvi/vyshnavi_work_progress/public/background-music.mp3`

### Quick Download Example (Pixabay):
```bash
# Create public directory if it doesn't exist
mkdir -p /Users/vyshanvi/vyshnavi_work_progress/public

# Download a free track (you'll need to do this manually from the website)
# Then move it to:
# /Users/vyshanvi/vyshnavi_work_progress/public/background-music.mp3
```

## 📝 Step 2: Enable Subtitles (Optional)

Subtitles are **optional** but recommended. They require an OpenAI API key.

### Option A: With Subtitles (Auto-Generated)

1. **Get OpenAI API Key**:
   - Go to: https://platform.openai.com/api-keys
   - Click "Create new secret key"
   - Copy the key (starts with `sk-...`)

2. **Set Environment Variable**:
   ```bash
   export OPENAI_API_KEY="sk-your-actual-key-here"
   ```

3. **Render with subtitles**:
   ```bash
   npm run render -- ~/Downloads/input.zip
   ```

   Subtitles will be generated automatically! ✨

### Option B: Without Subtitles (Skip)

Just render without setting the API key:
```bash
npm run render -- ~/Downloads/input.zip
```

You'll see: `⚠️  Skipping subtitles (set OPENAI_API_KEY env variable to enable)`

## 🚀 Quick Start

### Minimal Setup (No Subtitles):

```bash
cd /Users/vyshanvi/vyshnavi_work_progress

# 1. Download background music to public/background-music.mp3
# (Do this manually from Pixabay or YouTube Audio Library)

# 2. Render
npm run render -- ~/Downloads/input.zip
```

### Full Setup (With Subtitles):

```bash
cd /Users/vyshanvi/vyshnavi_work_progress

# 1. Download background music to public/background-music.mp3

# 2. Set OpenAI API key
export OPENAI_API_KEY="sk-your-key-here"

# 3. Render
npm run render -- ~/Downloads/input.zip
```

## 🎬 What You'll Get

✅ **Portrait video** (1080x1920)
✅ **Your videos stitched** (exact length, no lag)
✅ **Video audio muted** (only separate audio files play)
✅ **Audio trimmed** (last 1 second removed)
✅ **Subtitles overlaid** (if API key provided)
✅ **Background music** (15% volume, loops throughout)

## 📊 Cost Estimate

- **Background Music**: FREE
- **Subtitles (OpenAI Whisper API)**:
  - $0.006 per minute of audio
  - Example: 5 minutes of audio = $0.03
  - Very affordable! 💰

## 🎨 Subtitle Styling

Subtitles appear at the bottom with:
- Black semi-transparent background
- White bold text
- Large font (48px)
- Word-by-word timing
- Smooth appearance/disappearance

## ⚡ Tips

1. **Background Music Volume**: Currently set to 15% (won't overpower voice)
2. **Subtitle Timing**: Auto-synced to exact word timestamps
3. **Audio Trim**: Removes awkward pauses at the end of segments
4. **Fast Rendering**: Still using ultrafast preset (3-5x faster)

## 🔧 Troubleshooting

**"No background music found"**
- Download an MP3 and save it to: `public/background-music.mp3`

**"Skipping subtitle generation"**
- Set `OPENAI_API_KEY` environment variable
- Or skip subtitles (videos will render fine without them)

**"OpenAI API error"**
- Check your API key is valid
- Ensure you have credits in your OpenAI account
- Check audio files are valid MP3 format

## 📁 Final File Structure

```
vyshnavi_work_progress/
├── public/
│   └── background-music.mp3  ← Download this!
├── output/
│   └── final-video.mp4       ← Your result!
└── ... (other files)
```

Ready to create amazing educational videos! 🎓✨
