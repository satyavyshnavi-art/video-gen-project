import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setCodec("h264");
Config.setCrf(28); // Higher CRF = lower quality but MUCH faster
Config.setPixelFormat("yuv420p");
Config.setProResProfile("3000"); // Fast encoding preset
