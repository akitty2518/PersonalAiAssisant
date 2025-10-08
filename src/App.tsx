import { useEffect, useState } from "react";
// import Sidebar from "./components/Sidebar/Sidebar";
import ChatWindow from "./components/chat/ChatWindow";
import Header from "./components/Header/Header";
import { ThemeProvider } from "./components/context/ThemeContext";
import { Box, CssBaseline } from "@mui/material";
import { dummyMessages } from "./components/dummyMessages";

type MessageType = {
  id: string;
  sender: "user" | "ai";
  text: string;
};

const LOCAL_KEY = "chat_messages";

function AppContent() {
  const [messages, setMessages] = useState<MessageType[]>([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_KEY);
    if (stored) {
      setMessages(JSON.parse(stored));
    } else {
      const formatted: MessageType[] = dummyMessages.map((msg) => ({
        id: msg.messageId,
        sender: msg.isBot ? "ai" : "user",
        text: msg.message,
      }));
      setMessages(formatted);
      localStorage.setItem(LOCAL_KEY, JSON.stringify(formatted));
    }
  }, []);

  // Save to localStorage whenever messages change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(messages));
    }
  }, [messages]);

  const handleSendMessage = (text: string) => {
    const newUserMessage = {
      id: Date.now().toString(),
      sender: "user" as const,
      text,
    };
    setMessages((prev) => [...prev, newUserMessage]);

    // Simulate AI reply
    setLoading(true);
    setTimeout(() => {
      const aiResponse = {
        id: (Date.now() + 1).toString(),
        sender: "ai" as const,
        text: "This is an AI-generated reply to: " + text,
      };
      setMessages((prev) => [...prev, aiResponse]);
      setLoading(false);
    }, 1200);
  };

  // const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  return (
    <Box
      display="flex"
      flexDirection="column" // make header + chat vertical
      bgcolor="background.default"
      color="text.primary"
      minHeight="100vh"
      width="100vw"
    >
      <CssBaseline />
      <Header />
      {/* <Box flex={1} display="flex" width="100%"> */}
      <ChatWindow
        messages={messages}
        onSendMessage={handleSendMessage}
        loading={loading}
      />
      {/* </Box> */}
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
