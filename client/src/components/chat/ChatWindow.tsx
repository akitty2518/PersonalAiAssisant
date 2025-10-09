// src/components/chat/ChatWindow.tsx
import React, { useRef, useEffect, useState } from "react";
import { Box,Typography, useTheme } from "@mui/material";
import ChatInput from "./ChatInputt";
import Message from "./Message";
import { io, Socket } from "socket.io-client";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import TypewriterText from "./TypewriterText";

interface ChatWindowProps {
  conversationId: string;
}

interface MessageType {
  id: string;
  msg: string;
  role: "user" | "assistant";
  timestamp: Date | string;
}

const LOCAL_KEY = "chat_messages";

const ChatWindow: React.FC<ChatWindowProps> = ({ conversationId }) => {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [loading, setLoading] = useState(false);

  const socketRef = useRef<Socket | null>(null);
  const aiMessageRef = useRef<string>("");

  const theme = useTheme();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isThinking, setIsThinking] = useState(false);

  // 🔹 Load chat history from localStorage asdf
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_KEY);
    if (stored) {
      setMessages(JSON.parse(stored));
    } else {
      localStorage.setItem(LOCAL_KEY, JSON.stringify([]));
    }
  }, []);

  // 🔹 Save messages whenever updated
  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(messages));
  }, [messages]);

  // 🔹 Auto-scroll when new messages arrive
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  // 🔹 Initialize socket
  useEffect(() => {
    const socket = io("wss://assistant-production-911e.up.railway.app", {
      transports: ["websocket"],
     
    });

    socketRef.current = socket;

    socket.on("connect", () => console.log("✅ Connected to server"));

    // --- AI Thinking ---
    socket.on("thinking", () => {
      console.log("🤖 AI is thinking...");
      setLoading(true);
      setIsThinking(true);
      aiMessageRef.current = "";
    });

    // --- AI Streaming ---
    aiMessageRef.current = "";
    socket.on("continue", (data: { message: string; id: string }) => {
      setIsThinking(false);
      aiMessageRef.current += data.message;

      setMessages((prev) => {
        const updated = [...prev];
        const last = updated[updated.length - 1];

        if (last?.id === "ai-thinking") {
          // Replace placeholder with the streaming text
          updated[updated.length - 1] = {
            ...last,
            id: "ai-streaming",
            msg: aiMessageRef.current,
          };
        } else if (last?.id === "ai-streaming") {
          // Keep appending to the same message
          updated[updated.length - 1] = {
            ...last,
            msg: aiMessageRef.current,
          };
        } else {
          // Safety fallback (create a new one)
          updated.push({
            id: "ai-streaming",
            msg: aiMessageRef.current,
            role: "assistant",
            timestamp: new Date().toISOString(),
          });
        }
        return updated;
      });
    });

    // --- AI Done ---
    socket.on("done", () => {
      console.log("✅ AI stream completed");
      setLoading(false);

      // Capture the message before clearing ref
      const finalMessage = aiMessageRef.current.trim();

      // Finalize AI message
      setMessages((prev) => {
        const updated = [...prev];
        const last = updated[updated.length - 1];
        if (last?.id === "ai-streaming") {
          updated[updated.length - 1] = {
            ...last,
            id: Date.now().toString(),
            msg: finalMessage,
          };
        }
        return updated;
      });

      // Save to localStorage
      aiMessageRef.current = ""; // clear AFTER setMessages
    });

    socket.on("error", (err) => {
      console.error("❌ Stream error:", err);
      setLoading(false);
      aiMessageRef.current = "";
    });

    socket.on("disconnect", () => console.log("🔌 Disconnected from server"));

    return () => {
      socket.disconnect();
      console.log("🧹 Socket cleaned up");
    };
  }, [conversationId]);

  // 🔹 Send user message
  const handleSendMessage = (text: string) => {
    const newMsg: MessageType = {
      id: Date.now().toString(),
      msg: text,
      role: "user",
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, newMsg]);
    localStorage.setItem(LOCAL_KEY, JSON.stringify([...messages, newMsg]));
    setLoading(true);

    socketRef.current?.emit("send-message", {
      message: text,
      conversationId,
    });
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      width="100%"
      height="100vh"
      overflow="hidden"
      bgcolor={theme.palette.mode === "dark" ? "#0F111A" : "#F5F5F5"}
      color={theme.palette.text.primary}
      p={{ xs: 1, sm: 2, md: 3 }}
    >
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="flex-end"
        width={{ xs: "100%", sm: "80%", md: "60%" }}
        height="100%"
        position="relative"
        overflow="hidden"
      >
        {messages.length === 0 && !loading && (
          <Box
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            flex={1}
            textAlign="center"
            px={2}
            minHeight="60vh"
          >
            <Box
              sx={{
                width: { xs: 50, sm: 60 },
                height: { xs: 50, sm: 60 },
                borderRadius: "50%",
                bgcolor: theme.palette.primary.main,
                mb: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: theme.palette.primary.contrastText,
              }}
            >
              <SmartToyIcon sx={{ fontSize: { xs: 24, sm: 30 } }} />
            </Box>

            
            <TypewriterText text="Hi, I'm Your Personal AI Assistant" />
            

            <Typography sx={{ fontSize: { xs: 14, sm: 16 } }} mb={1}>
              Can I help you with anything?
            </Typography>
          </Box>
        )}
        <Box
          ref={scrollRef}
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
            overflowX: "hidden",
            mt: 7,
          }}
        >
          {messages.map((msg) => (
            <Message
              key={msg.id}
              sender={msg.role}
              text={msg.msg}
              timestamp={msg?.timestamp || new Date().toISOString()}
            />
          ))}

          {isThinking && (
            <Message
              key="thinking-ui"
              sender="assistant"
              text="Thinking..."
              timestamp={new Date().toISOString()}
            />
          )}
        </Box>

        <Box
          position="sticky"
          bottom={0}
          width="100%"
          bgcolor={theme.palette.mode === "dark" ? "#0F111A" : "#F5F5F5"}
          mb={2}
          sx={{ backdropFilter: "blur(10px)" }}
        >
          <ChatInput onSend={handleSendMessage} />
        </Box>
      </Box>
    </Box>
  );
};

export default ChatWindow;
