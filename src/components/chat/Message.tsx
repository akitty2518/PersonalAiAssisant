import React from "react";
import { Box, Paper, Typography, Avatar, useTheme } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import SmartToyIcon from "@mui/icons-material/SmartToy";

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
      alignItems="flex-end"
      mb={1.5}
      px={{ xs: 1, sm: 2 }}
    >
      {/* Bot Icon (left side) */}
      {!isUser && (
        <Avatar
          sx={{
            bgcolor: theme.palette.secondary.main,
            width: { xs: 30, sm: 36 },
            height: { xs: 30, sm: 36 },
            mr: 1,
          }}
        >
          <SmartToyIcon fontSize="small" />
        </Avatar>
      )}

      {/* Message Bubble */}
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
          maxWidth: { xs: "75%", sm: "70%" },
          wordBreak: "break-word",
        }}
      >
        <Typography fontSize={{ xs: 12, sm: 14 }}>{text}</Typography>
      </Paper>

      {/* User Icon (right side) */}
      {isUser && (
        <Avatar
          sx={{
            bgcolor: theme.palette.primary.main,
            width: { xs: 30, sm: 36 },
            height: { xs: 30, sm: 36 },
            ml: 1,
            color: theme.palette.primary.contrastText,
          }}
        >
          <PersonIcon fontSize="small" />
        </Avatar>
      )}
    </Box>
  );
};

export default Message;
