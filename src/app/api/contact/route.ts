// src/app/api/contact/route.ts

import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(req: NextRequest) {
  try {
    const { email, message } = await req.json()

    if (!email || !message) {
      return NextResponse.json(
        { error: "Email and message are required." },
        { status: 400 }
      )
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    await transporter.sendMail({
      from: `"ToolHive Contact" <${process.env.EMAIL_USER}>`,
      to: "eksreehari05@gmail.com",
      subject: `New message from ${email}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #0f0a1e; color: #fff; padding: 32px; border-radius: 16px; border: 1px solid rgba(168,85,247,0.3);">
          <h2 style="color: #a78bfa; margin-bottom: 8px;">New Contact Message</h2>
          <p style="color: #94a3b8; margin-bottom: 24px;">You received a new message via ToolHive contact form.</p>
          <div style="background: rgba(255,255,255,0.05); border-radius: 12px; padding: 20px; margin-bottom: 16px; border: 1px solid rgba(255,255,255,0.1);">
            <p style="color: #c4b5fd; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 8px;">From</p>
            <p style="color: #fff; font-size: 16px; margin: 0;">${email}</p>
          </div>
          <div style="background: rgba(255,255,255,0.05); border-radius: 12px; padding: 20px; border: 1px solid rgba(255,255,255,0.1);">
            <p style="color: #c4b5fd; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 8px;">Message</p>
            <p style="color: #fff; font-size: 16px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error("[contact] Error:", error)
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    )
  }
}