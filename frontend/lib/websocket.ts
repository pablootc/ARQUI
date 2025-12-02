let ws: WebSocket | null = null
const listeners: Map<string, Set<(data: any) => void>> = new Map()

export function connectWebSocket(url = "ws://localhost:3001") {
  return new Promise((resolve, reject) => {
    try {
      ws = new WebSocket(url)

      ws.onopen = () => {
        console.log("WebSocket connected")
        resolve(ws)
      }

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          const eventType = data.type

          if (listeners.has(eventType)) {
            listeners.get(eventType)?.forEach((callback) => {
              callback(data)
            })
          }
        } catch (error) {
          console.error("Error parsing WebSocket message:", error)
        }
      }

      ws.onerror = (error) => {
        console.error("WebSocket error:", error)
        reject(error)
      }

      ws.onclose = () => {
        console.log("WebSocket disconnected")
        // Intentar reconectar después de 5 segundos
        setTimeout(() => {
          connectWebSocket(url).catch(console.error)
        }, 5000)
      }
    } catch (error) {
      reject(error)
    }
  })
}

export function onStockUpdate(callback: (product: any) => void) {
  if (!listeners.has("stock_update")) {
    listeners.set("stock_update", new Set())
  }
  listeners.get("stock_update")?.add(callback)

  return () => {
    listeners.get("stock_update")?.delete(callback)
  }
}

export function disconnectWebSocket() {
  if (ws) {
    ws.close()
    ws = null
  }
}

export function isWebSocketConnected(): boolean {
  return ws !== null && ws.readyState === WebSocket.OPEN
}
