import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const res = await fetch("https://cc-backend-lime.vercel.app/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })

    const text = await res.text()

    return new NextResponse(text, {
      status: res.status,
      headers: { "Content-Type": res.headers.get("content-type") || "application/json" },
    })
  } catch (err: any) {
    console.error("Proxy error:", err)
    return NextResponse.json({ error: err?.message || "Proxy error" }, { status: 500 })
  }
}
