import React from "react";
import { Box, Paper, Typography, Avatar, useTheme } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MessageProps {
  sender: "user" | "assistant";
  text: string;
  timestamp: Date | string;
}

const Message: React.FC<MessageProps> = ({ sender, text, timestamp }) => {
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
           pb: isUser ? 2 : 1,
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
          minWidth: { xs: "20%", sm: "8%" },
          wordBreak: "break-word",
          position: "relative",
        }}
      >
        {isUser ? (
          <Typography fontSize={{ xs: 12, sm: 14 }}>{text}</Typography>
        ) : (
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              p: ({ node, ...props }) => (
                <Typography
                  fontSize={{ xs: 12, sm: 14 }}
                  sx={{ whiteSpace: "pre-wrap", mb: 1 }}
                  {...props}
                />
              ),
              li: ({ node, ...props }) => (
                <li
                  style={{ marginLeft: "1rem", marginBottom: "4px" }}
                  {...props}
                />
              ),
              code: ({ node, inline, ...props }: any) =>
                inline ? (
                  <code
                    style={{
                      background: "#2d2d2d33",
                      borderRadius: 4,
                      padding: "0 4px",
                      fontFamily: "monospace",
                    }}
                    {...props}
                  />
                ) : (
                  <pre
                    style={{
                      background: "#2d2d2d",
                      color: "#f8f8f2",
                      padding: "8px",
                      borderRadius: 6,
                      overflowX: "auto",
                      fontFamily: "monospace",
                      margin: "8px 0",
                    }}
                  >
                    <code {...props} />
                  </pre>
                ),
            }}
          >
            {text}
          </ReactMarkdown>
        )}

        {/* Timestamp */}
        <Typography
          variant="caption"
          sx={{
            position: "absolute",
            bottom: 1,
            right: 7,
            fontSize: "0.65rem",

            color:
              theme.palette.mode === "light"
                ? "#999999"
                : theme.palette.text.secondary,
            mt: 4,
          }}
        >
          {new Date(timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Typography>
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
