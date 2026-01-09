import React from "react";
import {
  TextField,
  IconButton,
  InputAdornment,
  Box,
  CircularProgress,
  Avatar,
  Typography, // ADD THIS
} from "@mui/material";
import {
  Send as SendIcon,
} from "@mui/icons-material";
import { useUser } from "@clerk/clerk-react";

const ChatInput = ({ input, setInput, sendMessage, isLoading }) => {
  const { user } = useUser();

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isLoading && input.trim()) {
        sendMessage();
      }
    }
  };

  return (
    <Box
      sx={{
        p: 2,
        borderTop: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        position: "sticky",
        bottom: 0,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
        <Avatar
          src={user?.imageUrl}
          sx={{ width: 32, height: 32 }}
          alt={user?.firstName || "User"}
        />
        <Typography variant="body2" color="text.secondary">
          {user?.firstName
            ? `Chatting as ${user.firstName}`
            : "Send a message"}
        </Typography>
      </Box>
      <TextField
        fullWidth
        multiline
        maxRows={4}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Type your message..."
        variant="outlined"
        disabled={isLoading}
        InputProps={{
          sx: {
            borderRadius: 4,
            bgcolor: "background.default",
          },
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={sendMessage}
                disabled={isLoading || !input.trim()}
                color="primary"
                sx={{
                  bgcolor: "primary.main",
                  color: "white",
                  "&:hover": {
                    bgcolor: "primary.dark",
                  },
                  "&.Mui-disabled": {
                    bgcolor: "action.disabledBackground",
                  },
                }}
              >
                {isLoading ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <SendIcon fontSize="small" />
                )}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
    </Box>
  );
};

export default ChatInput;