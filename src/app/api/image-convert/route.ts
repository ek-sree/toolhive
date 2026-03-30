import { convertImage } from "@/src/lib/services/imageConvert.service"
import { SupportedFormat } from "@/src/lib/types/imageConvert.types"
import { validateConvertRequest } from "@/src/lib/validators/imageConvert.validator"
import { NextRequest, NextResponse } from "next/server"

// Strips any character outside printable ASCII (32–126)
function sanitizeFilename(name: string): string {
  return name.replace(/[^\x20-\x7E]/g, "_")
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()

    const file = formData.get("file") as File | null
    const targetFormat = formData.get("targetFormat") as string | null

    const validation = validateConvertRequest(file, targetFormat)
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 })
    }

    const arrayBuffer = await file!.arrayBuffer()
    const fileBuffer = Buffer.from(arrayBuffer)

    const result = await convertImage(
      fileBuffer,
      file!.name,
      targetFormat!.toUpperCase() as SupportedFormat
    )

    const safeFileName = sanitizeFilename(result.outputFileName)

    const body = Uint8Array.from(result.buffer).buffer

    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": result.mimeType,
        "Content-Disposition": `attachment; filename="${safeFileName}"`,
        "Content-Length": result.buffer.length.toString(),
      },
    })
  } catch (error) {
    console.error("[image-convert] Error:", error)
    return NextResponse.json(
      { error: "Internal server error. Conversion failed." },
      { status: 500 }
    )
  }
}