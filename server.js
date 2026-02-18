const express = require("express");
const WebSocket = require("ws");

// Express server
const app = express();
const server = app.listen(3002, () => {
  console.log("Server running on http://localhost:3002");
});



// WebSocket server
const wss = new WebSocket.Server({ server });

// Quand un client se connecte
wss.on("connection", (ws) => {
  console.log("Client connected");

  // quand on reçoit un message du client
  ws.on("message", (message) => {
    console.log("Received:", message.toString());

    // envoyer le message à tous les clients connectés
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send("Client says: " + message);
      }
    });
  });

  ws.on("close", () => {
    console.log("Client disconnected");
  });
});

// route Express normale
app.get("/", (req, res) => {
  res.send("WebSocket server is running");
});