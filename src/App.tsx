import { useState } from "react";
// import Sidebar from "./components/Sidebar/Sidebar";
import ChatWindow from "./components/chat/ChatWindow";
import Header from "./components/Header/Header";
import { ThemeProvider } from "./components/context/ThemeContext";
import { Box, CssBaseline } from "@mui/material";



function AppContent() {
  // const [threads, setThreads] = useState<string[]>(["Travel Chat", "Gift Chat"]);
  const [messages, setMessages] = useState<
    { id: string; sender: "user" | "ai"; text: string }[]
  >([]);
  const [loading, setLoading] = useState(false);
  // const [sidebarOpen, setSidebarOpen] = useState(true);

  // const handleNewChat = () => setMessages([]);
  // const handleSelectThread = (threadId: string) => console.log("Selected thread:", threadId);

  const handleSendMessage = (text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), sender: "user", text },
    ]);
    setLoading(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: "ai",
          text: `AI response to "${text}"`,
        },
      ]);
      setLoading(false);
    }, 1000);
  };

  // const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  return (
    <Box
      display="flex"
      flexDirection="column" // make header + chat vertical
      bgcolor="background.default"
      color="text.primary"
      minHeight="100vh"
      width="100vw" // full width of viewport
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
