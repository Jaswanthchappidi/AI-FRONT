import React, { useState } from "react";
import {
  Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Typography, IconButton, TextField, Button, Avatar, useTheme, useMediaQuery, alpha
} from "@mui/material";
import {
  Add as AddIcon, DarkMode as DarkModeIcon,
  LightMode as LightModeIcon, SmartToy as RobotIcon, Chat as ChatIcon
} from "@mui/icons-material";

const Sidebar = ({ 
  isDarkMode, 
  toggleTheme, 
  isOpen, 
  toggleSidebar, 
  onNewChat, 
  onSelectChat, 
  chats, 
  currentChatId 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [searchQuery, setSearchQuery] = useState("");

  const filteredChats = (chats || []).filter(chat =>
    chat.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const drawerContent = (
    <Box sx={{ 
      display: "flex", 
      flexDirection: "column", 
      height: "100vh", 
      bgcolor: isDarkMode ? "#0f172a" : "#ffffff",
      borderRight: isDarkMode ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.1)"
    }}>
      {/* Header */}
      <Box sx={{ p: 2, borderBottom: 1, borderColor: "divider", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Avatar sx={{ bgcolor: "#6366f1", width: 32, height: 32 }}>
            <RobotIcon fontSize="small" />
          </Avatar>
          <Typography variant="h6" sx={{ fontWeight: 800, color: isDarkMode ? "#fff" : "#000", fontSize: "1.1rem" }}>
            MINI BOT
          </Typography>
        </Box>
        <IconButton onClick={toggleTheme} size="small" sx={{ color: isDarkMode ? "#fff" : "#000" }}>
          {isDarkMode ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
        </IconButton>
      </Box>

      {/* Action Buttons */}
      <Box sx={{ p: 2 }}>
        <Button 
          fullWidth 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={onNewChat} 
          sx={{ 
            borderRadius: 2, 
            bgcolor: "#6366f1",
            textTransform: 'none',
            fontWeight: 600,
            '&:hover': { bgcolor: "#4f46e5" }
          }}
        >
          New chat
        </Button>
      </Box>

      {/* Search */}
      <Box sx={{ px: 2, pb: 2 }}>
        <TextField 
          fullWidth 
          size="small" 
          placeholder="Search chats..." 
          value={searchQuery} 
          onChange={(e) => setSearchQuery(e.target.value)} 
          variant="outlined"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              bgcolor: isDarkMode ? alpha("#fff", 0.05) : alpha("#000", 0.03)
            }
          }}
        />
      </Box>

      {/* Chat List */}
      <Box sx={{ flex: 1, overflow: "auto" }}>
        <List sx={{ px: 1 }}>
          {filteredChats.map((chat) => (
            <ListItem key={chat.id} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton 
                selected={currentChatId === chat.id} 
                onClick={() => onSelectChat(chat.id)}
                sx={{
                  borderRadius: 2,
                  '&.Mui-selected': {
                    bgcolor: alpha("#6366f1", 0.2),
                    '&:hover': { bgcolor: alpha("#6366f1", 0.3) }
                  },
                  '&:hover': { bgcolor: alpha(isDarkMode ? "#fff" : "#000", 0.05) }
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <ChatIcon fontSize="small" sx={{ color: currentChatId === chat.id ? "#6366f1" : "inherit" }} />
                </ListItemIcon>
                <ListItemText 
                  primary={chat.title} 
                  primaryTypographyProps={{ 
                    fontSize: '0.875rem', 
                    fontWeight: currentChatId === chat.id ? 600 : 400,
                    noWrap: true 
                  }} 
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );

  return (
    <Drawer 
      variant={isMobile ? "temporary" : "permanent"} 
      open={isOpen} 
      onClose={toggleSidebar} 
      sx={{ 
        width: 280,
        '& .MuiDrawer-paper': { width: 280, border: 'none' }
      }}
    >
      {drawerContent}
    </Drawer>
  );
};

export default Sidebar;