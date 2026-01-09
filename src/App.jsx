import React, { useState, useEffect } from "react";
import {
  Box,
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  CircularProgress,
} from "@mui/material";
import {
  SignedIn,
  SignedOut,
  UserButton,
  useUser,
  useAuth,
} from "@clerk/clerk-react";
import { Menu as MenuIcon, SmartToy as RobotIcon } from "@mui/icons-material";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import LandingPage from "./components/LandingPage";
import ParticlesBackground from "./components/animations/ParticlesBackground";

const App = () => {
  const [messages, setMessages] = useState([]);
  const [chats, setChats] = useState([]); 
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true); 
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentChatId, setCurrentChatId] = useState(null);
  
  const { isLoaded, user } = useUser();
  const { getToken } = useAuth();

  useEffect(() => {
    if (user) {
      fetchHistory();
    }
  }, [user]);

  const fetchHistory = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/history/${user.id}`);
      if (response.ok) {
        const data = await response.json();
        setChats(data);
      }
    } catch (error) {
      console.error("History fetch error:", error);
    }
  };

  const handleNewChat = () => {
    setMessages([]); 
    setCurrentChatId(null);
    if (window.innerWidth < 900) setSidebarOpen(false);
  };

  // Function to load a specific conversation
  const handleSelectChat = async (chatId) => {
    setIsLoading(true);
    setCurrentChatId(chatId);
    try {
      const response = await fetch(`http://localhost:8000/api/chat/${chatId}`);
      if (response.ok) {
        const data = await response.json();
        setMessages(data);
      }
    } catch (error) {
      console.error("Error loading chat:", error);
    } finally {
      setIsLoading(false);
      if (window.innerWidth < 900) setSidebarOpen(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || !user) return;
    
    const userMessage = { 
      id: Date.now(),
      sender: "user", 
      text: input, 
      timestamp: new Date().toISOString() 
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const token = await getToken();
      const response = await fetch("http://localhost:8000/api/chat/", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json", 
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ message: input, user_id: user.id }),
      });

      const data = await response.json();
      setMessages((prev) => [...prev, { 
        id: Date.now() + 1,
        sender: "bot", 
        text: data.response 
      }]);
      
      fetchHistory(); 
    } catch (error) {
      setMessages((prev) => [...prev, { 
        id: Date.now() + 1,
        sender: "bot", 
        text: "Error connecting to Mini Bot." 
      }]);
    } finally { 
      setIsLoading(false); 
    }
  };

  const theme = createTheme({
    palette: {
      mode: isDarkMode ? "dark" : "light",
      primary: { main: "#6366f1" },
      background: {
        default: isDarkMode ? "transparent" : "#f8fafc",
        paper: isDarkMode ? "rgba(30, 41, 59, 0.7)" : "#ffffff",
      },
    },
    shape: { borderRadius: 12 },
  });

  if (!isLoaded) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", bgcolor: "#0f172a" }}>
        <CircularProgress sx={{ color: "#6366f1" }} />
      </Box>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ 
        position: 'relative', 
        minHeight: '100vh', 
        width: '100vw', 
        background: isDarkMode ? 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)' : '#f8fafc',
        overflow: 'hidden' 
      }}>
        <ParticlesBackground />

        <SignedOut>
          <LandingPage />
        </SignedOut>

        <SignedIn>
          <Box sx={{ display: "flex", width: "100vw", height: "100vh", position: 'relative', zIndex: 1 }}>
            <Sidebar
              isDarkMode={isDarkMode}
              toggleTheme={() => setIsDarkMode(!isDarkMode)}
              isOpen={sidebarOpen}
              toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
              onNewChat={handleNewChat}
              onSelectChat={handleSelectChat}
              chats={chats}
              currentChatId={currentChatId}
            />

            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <AppBar position="static" elevation={0} sx={{ bgcolor: "rgba(15, 23, 42, 0.5)", backdropFilter: "blur(10px)" }}>
                <Toolbar>
                  <IconButton onClick={() => setSidebarOpen(!sidebarOpen)} sx={{ mr: 2, color: 'white' }}>
                    <MenuIcon />
                  </IconButton>
                  <RobotIcon sx={{ mr: 1, color: "#6366f1" }} />
                  <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 800, color: 'white' }}>
                    MINI BOT AI
                  </Typography>
                  <UserButton />
                </Toolbar>
              </AppBar>

              <Box sx={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", bgcolor: 'transparent' }}>
                <ChatWindow messages={messages} isLoading={isLoading} />
                <ChatInput input={input} setInput={setInput} sendMessage={sendMessage} isLoading={isLoading} />
              </Box>
            </Box>
          </Box>
        </SignedIn>
      </Box>
    </ThemeProvider>
  );
};

export default App;