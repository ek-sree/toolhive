// src/lib/types/imageConvert.types.ts

export type SupportedFormat = "PNG" | "JPG" | "WEBP" | "GIF" | "AVIF"

export interface ConvertRequest {
  file: File
  targetFormat: SupportedFormat
}

export interface ConvertResponse {
  success: boolean
  downloadUrl?: string
  fileName?: string
  message?: string
  error?: string
}