// src/components/chat/TypewriterText.tsx
import React, { useEffect, useRef, useState } from "react";
import { Typography } from "@mui/material";

interface TypewriterTextProps {
  text: string;
  speed?: number; // typing speed per character (in ms)
}

const TypewriterText: React.FC<TypewriterTextProps> = ({ text, speed = 50 }) => {
  const [displayedText, setDisplayedText] = useState("");
  const indexRef = useRef(0);
   const intervalRef = useRef<number | null>(null); 

  useEffect(() => {
    // Reset state on new text
    setDisplayedText("");
    indexRef.current = 0;

    // Clear any previous interval
    if (intervalRef.current) clearInterval(intervalRef.current);

    // Start typing effect
    intervalRef.current = setInterval(() => {
      setDisplayedText((prev) => {
        const nextChar = text.charAt(indexRef.current);
        indexRef.current += 1;

        if (indexRef.current >= text.length) {
          if (intervalRef.current) clearInterval(intervalRef.current);
        }

        return prev + nextChar;
      });
    }, speed);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [text, speed]);

  return (
    <Typography
      variant="h6"
      sx={{ fontSize: { xs: 16, sm: 20 } }}
      fontWeight="bold"
      gutterBottom
    >
      {displayedText}
    </Typography>
  );
};

export default TypewriterText;
