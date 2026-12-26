import { headers } from "next/headers"
import { NextResponse } from "next/server"

import { auth } from "@/lib/auth"

const MAX_IMAGE_BYTES = 5 * 1024 * 1024
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
])

export async function POST(request: Request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session?.user) {
    return NextResponse.json(
      { success: false, message: "Please log in to upload images." },
      { status: 401 }
    )
  }

  if (session.user.isBlocked) {
    return NextResponse.json(
      { success: false, message: "Your account is currently restricted." },
      { status: 403 }
    )
  }

  const apiKey = process.env.IMGBB_API_KEY
  if (!apiKey) {
    console.error("IMGBB_API_KEY is missing in environment.")
    return NextResponse.json(
      { success: false, message: "Image upload service is unavailable." },
      { status: 500 }
    )
  }

  try {
    const formData = await request.formData()
    const file = formData.get("image")

    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "Select an image file to upload." },
        { status: 400 }
      )
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        {
          success: false,
          message: "Only JPEG, PNG, WebP, AVIF, or GIF images are allowed.",
        },
        { status: 400 }
      )
    }

    if (file.size > MAX_IMAGE_BYTES) {
      return NextResponse.json(
        { success: false, message: "Image must be 5 MB or smaller." },
        { status: 400 }
      )
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const imgbbBody = new FormData()
    imgbbBody.append("image", buffer.toString("base64"))

    const imgbbResponse = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        body: imgbbBody,
      }
    )

    if (!imgbbResponse.ok) {
      console.error("ImgBB upload failed:", imgbbResponse.status)
      return NextResponse.json(
        { success: false, message: "Image upload failed. Please try again." },
        { status: 502 }
      )
    }

    const payload = (await imgbbResponse.json()) as {
      data?: { display_url?: string; url?: string }
    }
    const url = payload.data?.display_url || payload.data?.url

    if (!url) {
      return NextResponse.json(
        { success: false, message: "Image upload failed. Please try again." },
        { status: 502 }
      )
    }

    return NextResponse.json({ success: true, url })
  } catch (error) {
    console.error("Upload route error:", error)
    return NextResponse.json(
      { success: false, message: "Image upload failed. Please try again." },
      { status: 500 }
    )
  }
}
