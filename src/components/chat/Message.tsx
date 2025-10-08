import React from "react";
import { Box, Paper, Typography, useTheme } from "@mui/material";

interface MessageProps {
  sender: "user" | "ai";
  text: string;
}

const Message: React.FC<MessageProps> = ({ sender, text }) => {
  const theme = useTheme();
  const isUser = sender === "user";

  return (
    <Box
      display="flex"
      justifyContent={isUser ? "flex-end" : "flex-start"}
      mb={1}
      px={{ xs: 1, sm: 2 }} // responsive padding
    >
      <Paper
        elevation={1}
        sx={{
          p: 1.5,
          borderRadius: 3,
          bgcolor: isUser
            ? theme.palette.primary.main
            : theme.palette.mode === "dark"
            ? "#1C1F2A"
            : "#E0E0E0",
          color: isUser
            ? theme.palette.primary.contrastText
            : theme.palette.text.primary,
          maxWidth: { xs: "90%", sm: "75%" },
          wordBreak: "break-word",
        }}
      >
        <Typography fontSize={{ xs: 12, sm: 14 }}>{text}</Typography>
      </Paper>
    </Box>
  );
};

export default Message;
