import { Server } from "socket.io";
import client from "../config/openaiClient";

export function attachSocket(server: any) {
  const io = new Server(server, {
    cors: { origin: "*" },
    // path: "/ws",
  });

  io.on("connection", (socket) => {
    console.log("user connected");
    socket.on(
      "send-message",
      async (payload: { conversationId: string; message: string }) => {
        socket.emit("thinking", {
          message: "Thinking...",
        });

        try {
          const { conversationId, message } = payload;
          console.log(message + " " + conversationId);
          let response = <any>[];
          try {
            response = await client.responses.create({
              max_output_tokens: 1000,
              model: "gpt-4o-mini",
              input: message,
              conversation: conversationId,
              store: true,
              stream: true,
            });
          } catch (error) {
            console.log(error);
          }

          for await (const event of response) {
            if (event.type === "response.output_text.delta") {
              socket.emit("continue", { message: event.delta });
            }
            if (event.type === "response.completed") {
              socket.emit("done", {
                message: "Done",
              });
              break;
            }
          }
        } catch (err: any) {
          socket.emit("error", { error: err?.message ?? "stream failed" });
        }
      }
    );

    socket.on("disconnect", () => {
      console.log("user disconnected");
    });
  });
}
