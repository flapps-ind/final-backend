import { addClient, removeClient } from "../emergency/route"

export async function GET() {
  const stream = new ReadableStream({
    start(controller) {
      addClient(controller)
    },
    cancel(controller) {
      removeClient(controller)
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}
