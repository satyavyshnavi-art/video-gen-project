import AdmZip from "adm-zip";
import * as fs from "fs";
import * as path from "path";

export interface ExtractedPaths {
  videosFolder: string;
  audioFolder: string;
  extractPath: string;
}

export function extractZip(zipPath: string): ExtractedPaths {
  // Validate zip file exists
  if (!fs.existsSync(zipPath)) {
    throw new Error(`Zip file not found at path: ${zipPath}`);
  }

  // Create timestamped extraction folder
  const timestamp = Date.now();
  const extractPath = path.join(process.cwd(), "temp", `extract_${timestamp}`);

  try {
    // Extract zip
    const zip = new AdmZip(zipPath);
    zip.extractAllTo(extractPath, true);

    // Validate structure
    const videosFolder = path.join(extractPath, "videos");
    const audioFolder = path.join(extractPath, "audio");

    if (!fs.existsSync(videosFolder) || !fs.existsSync(audioFolder)) {
      throw new Error("Zip must contain 'videos/' and 'audio/' folders");
    }

    // Check folders are directories
    if (!fs.statSync(videosFolder).isDirectory() || !fs.statSync(audioFolder).isDirectory()) {
      throw new Error("'videos/' and 'audio/' must be directories");
    }

    return {
      videosFolder,
      audioFolder,
      extractPath,
    };
  } catch (error) {
    // Clean up on error
    if (fs.existsSync(extractPath)) {
      fs.rmSync(extractPath, { recursive: true, force: true });
    }
    throw error;
  }
}
