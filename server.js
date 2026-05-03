const wss = new Map();

Deno.serve({ port: 8080 }, (req) => {
  if (req.headers.get("upgrade") !== "websocket") {
    return new Response("v86 relay online!");
  }

  const { socket: ws, response } = Deno.upgradeWebSocket(req);
  
  ws.onopen = () => {
    wss.set(ws, true);
    console.log("v86 connected! clients:", wss.size);
  };

  ws.onmessage = (e) => {
    for (const [client] of wss) {
      if (client !== ws && client.readyState === 1) {
        client.send(e.data);
      }
    }
  };

  ws.onclose = () => {
    wss.delete(ws);
    console.log("disconnected");
  };

  return response;
});
