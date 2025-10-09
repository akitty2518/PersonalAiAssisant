// src/App.tsx
import { useEffect, useState } from "react";
import ChatWindow from "./components/chat/ChatWindow";
import Header from "./components/Header/Header";
import { ThemeProvider } from "./components/context/ThemeContext";
import { Box, CssBaseline } from "@mui/material";
import axiosInstance from "./api/axiosInstance";

function AppContent() {
  const [conversationId, setConversationId] = useState<string>("");

  useEffect(() => {
    const getConversationId = async () => {
      const id = await axiosInstance.get("/conversation/id");
      return id.data.conversationId;
    };

    const existingId = localStorage.getItem("conversationId");

    if (existingId) {
      setConversationId(existingId);
    } else {
      getConversationId().then((newId) => {
        localStorage.setItem("conversationId", newId);
        setConversationId(newId);
      });
    }
  }, []);

  return (
    <Box
      display="flex"
      flexDirection="column"
      bgcolor="background.default"
      color="text.primary"
      minHeight="100vh"
      width="100vw"
    >
      <CssBaseline />
      <Header />
      <ChatWindow conversationId={conversationId} />
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
