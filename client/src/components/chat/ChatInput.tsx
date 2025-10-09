import React, { useState } from "react";
import { Box, TextField, IconButton, useTheme } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

interface ChatInputProps {
  onSend: (text: string) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend }) => {
  const [text, setText] = useState("");
  const theme = useTheme();

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <Box
      display="flex"
      alignItems="center"
      p={1}
      bgcolor={theme.palette.mode === "dark" ? "#1C1F2A" : "#FFFFFF"}
      borderRadius={3}
      boxShadow={3}
    >
      <TextField
        variant="outlined"
        placeholder="Ask me anything..."
        fullWidth
        size="small"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyPress={(e) => e.key === "Enter" && handleSend()}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 3,
            bgcolor: theme.palette.mode === "dark" ? "#2C2F3A" : "#F5F5F5",
            color: theme.palette.text.primary,
            "& fieldset": { border: "none" },
          },
        }}
      />
      <IconButton
        onClick={handleSend}
        color={theme.palette.mode === "dark" ? "secondary" : "primary"}
        sx={{ ml: 1 }}
      >
        <SendIcon />
      </IconButton>
    </Box>
  );
};

export default ChatInput;
