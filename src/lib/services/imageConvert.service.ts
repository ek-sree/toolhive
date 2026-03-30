// src/lib/services/imageConvert.service.ts
// Uses the 'sharp' library for image conversion.
// Install with: npm install sharp
// Install types: npm install -D @types/sharp

import sharp from "sharp"
import { SupportedFormat } from "../types/imageConvert.types"

export interface ConvertResult {
  buffer: Buffer
  mimeType: string
  outputFileName: string
}

const FORMAT_CONFIG: Record<
  SupportedFormat,
  { mimeType: string; sharpFormat: keyof sharp.FormatEnum }
> = {
  PNG:  { mimeType: "image/png",  sharpFormat: "png"  },
  JPG:  { mimeType: "image/jpeg", sharpFormat: "jpeg" },
  WEBP: { mimeType: "image/webp", sharpFormat: "webp" },
  GIF:  { mimeType: "image/gif",  sharpFormat: "gif"  },
  AVIF: { mimeType: "image/avif",  sharpFormat: "avif" },
}

export async function convertImage(
  fileBuffer: Buffer,
  originalName: string,
  targetFormat: SupportedFormat
): Promise<ConvertResult> {
  const config = FORMAT_CONFIG[targetFormat]

  const buffer = await sharp(fileBuffer)
    .toFormat(config.sharpFormat)
    .toBuffer()

  // Strip original extension and apply new one
  const baseName = originalName.replace(/\.[^.]+$/, "")
  const ext = targetFormat === "JPG" ? "jpg" : targetFormat.toLowerCase()
  const outputFileName = `${baseName}.${ext}`

  return {
    buffer,
    mimeType: config.mimeType,
    outputFileName,
  }
}