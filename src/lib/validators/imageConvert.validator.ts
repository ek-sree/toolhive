import { SupportedFormat } from "../types/imageConvert.types"


const SUPPORTED_FORMATS: SupportedFormat[] = ["PNG", "JPG", "WEBP", "GIF"]
const SUPPORTED_MIME_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/bmp",
]
const MAX_FILE_SIZE_MB = 10
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024

export interface ValidationResult {
  valid: boolean
  error?: string
}

export function validateConvertRequest(
  file: File | null,
  targetFormat: string | null
): ValidationResult {
  if (!file) {
    return { valid: false, error: "No file provided." }
  }

  if (!SUPPORTED_MIME_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: `Unsupported file type: ${file.type}. Accepted: PNG, JPG, WEBP, GIF, BMP.`,
    }
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: `File too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.`,
    }
  }

  if (!targetFormat) {
    return { valid: false, error: "Target format is required." }
  }

  if (!SUPPORTED_FORMATS.includes(targetFormat.toUpperCase() as SupportedFormat)) {
    return {
      valid: false,
      error: `Unsupported target format: ${targetFormat}. Accepted: ${SUPPORTED_FORMATS.join(", ")}.`,
    }
  }

  return { valid: true }
}