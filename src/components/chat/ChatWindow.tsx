import React, { useRef, useEffect } from "react";
import { Box, CircularProgress, Typography, useTheme } from "@mui/material";
import ChatInput from "./chatInput";
import Message from "./Message";

interface ChatWindowProps {
  messages: { id: string; sender: "user" | "ai"; text: string }[];
  onSendMessage: (text: string) => void;
  loading: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  onSendMessage,
  loading,
}) => {
  const theme = useTheme();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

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
      {/* Centered container */}
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="flex-end"
        width={{ xs: "100%", sm: "80%", md: "60%" }}
        height="100%"
        position="relative"
        overflow="hidden"
      >
        {/* Welcome message centered */}
        {messages.length === 0 && !loading && (
          <Box
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            flex={1}
            textAlign="center"
            px={2}
            minHeight="60vh" // center vertically
          >
            <Box
              sx={{
                width: { xs: 40, sm: 50 },
                height: { xs: 40, sm: 50 },
                borderRadius: "50%",
                bgcolor: theme.palette.primary.main,
                mb: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: theme.palette.primary.contrastText,
                fontSize: { xs: 18, sm: 24 },
              }}
            >
              ★
            </Box>
            <Typography
              variant="h6"
              sx={{ fontSize: { xs: 16, sm: 20 } }}
              fontWeight="bold"
              gutterBottom
            >
              Hi, I'm Your Personal AI Assistant
            </Typography>
            <Typography sx={{ fontSize: { xs: 14, sm: 16 } }} mb={1}>
              Can I help you with anything?
            </Typography>
          </Box>
        )}

        {/* Messages container */}
        {messages.length > 0 && (
          <Box
            ref={scrollRef}
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              overflowY: "auto",
              overflowX: "hidden",
            //   border: "1px solid",
              mt: 7
            }}
          >
            {messages.map((msg) => (
              <Message key={msg.id} sender={msg.sender} text={msg.text} />
            ))}

            {loading && (
              <Box display="flex" justifyContent="center" mt={2}>
                <CircularProgress size={20} />
              </Box>
            )}
          </Box>
        )}

        {/* Sticky Chat Input */}
        <Box
          position="sticky"
          bottom={0}
          width="100%"
          bgcolor={theme.palette.mode === "dark" ? "#0F111A" : "#F5F5F5"}
        //   pt={1}
        mb={2}
        sx={{ backdropFilter: "blur(10px)", }}
        
        >
          <ChatInput onSend={onSendMessage} />
        </Box>
      </Box>
    </Box>
  );
};

export default ChatWindow;
