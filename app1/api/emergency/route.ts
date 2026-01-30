import { NextResponse } from "next/server"

let clients: ReadableStreamDefaultController[] = []

export async function POST(req: Request) {
  const emergency = await req.json()

  // broadcast to all SSE clients
  clients.forEach((client) => {
    client.enqueue(
      `data: ${JSON.stringify(emergency)}\n\n`
    )
  })

  console.log("🚨 Emergency received:", emergency)

  return NextResponse.json({ ok: true })
}

// helper used by stream route
export function addClient(controller: ReadableStreamDefaultController) {
  clients.push(controller)
}

export function removeClient(controller: ReadableStreamDefaultController) {
  clients = clients.filter((c) => c !== controller)
}
