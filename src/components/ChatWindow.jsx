import React, { useEffect, useRef, useState } from "react";
import { Box, Paper, Typography, CircularProgress, Alert, Snackbar } from "@mui/material";
import ChatMessage from "./ChatMessage";
import { SmartToy as RobotIcon } from "@mui/icons-material";

const ChatWindow = ({ messages, isLoading }) => {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <Box sx={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", width: "100%" }}>
      {messages.length === 0 ? (
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 2 }}>
          <RobotIcon sx={{ fontSize: 80, color: '#6366f1', opacity: 0.5 }} />
          <Typography variant="h4" fontWeight="bold">MINI BOT</Typography>
          <Typography color="text.secondary">Start a conversation with your AI assistant</Typography>
        </Box>
      ) : (
        <Box sx={{ p: 2 }}>
          {messages.map((msg, index) => (
            <ChatMessage key={index} message={msg} />
          ))}
          {isLoading && <CircularProgress size={20} sx={{ m: 2 }} />}
          <div ref={messagesEndRef} />
        </Box>
      )}
    </Box>
  );
};

export default ChatWindow;