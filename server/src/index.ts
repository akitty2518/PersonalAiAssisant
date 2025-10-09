import express from "express";
import { attachSocket } from "./controllers/socket.controller";
import http from "node:http";
import conversationRoute from "./routes/conversation.route";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors({ origin: "*" }));

// Create one HTTP server
const server = http.createServer(app);

// Attach Socket.IO to that same server
attachSocket(server);

// Register your routes
app.use("/conversation", conversationRoute);

app.get("/check", (req, res) => res.send("OK"));

// Listen on a single port (e.g., 3000)
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server (HTTP + Socket.IO) running on http://localhost:${PORT}`);
});
