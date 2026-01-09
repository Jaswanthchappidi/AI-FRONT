import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  Fade,
  Slide,
  Zoom,
  useTheme,
  useMediaQuery,
  IconButton,
  AppBar,
  Toolbar,
} from '@mui/material';
import {
  Bolt as BoltIcon,
  SmartToy as RobotIcon,
  AutoAwesome as AutoAwesomeIcon,
  Security as SecurityIcon,
  ArrowForward as ArrowForwardIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { SignInButton, SignUpButton } from '@clerk/clerk-react';
import ParticlesBackground from './animations/ParticlesBackground';
import { keyframes } from '@emotion/react';

// Animations
const floatAnimation = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
`;

const glowAnimation = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.5); }
  50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.8); }
`;

const gradientAnimation = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const LandingPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [animatedText, setAnimatedText] = useState('');
  const fullText = 'MINI BOT'; // Rebranded from INDIGO MIND
  
  useEffect(() => {
    let i = 0;
    const typingEffect = setInterval(() => {
      if (i <= fullText.length) {
        setAnimatedText(fullText.substring(0, i));
        i++;
      } else {
        clearInterval(typingEffect);
      }
    }, 150);
    
    return () => clearInterval(typingEffect);
  }, []);

  const features = [
    {
      icon: <BoltIcon sx={{ fontSize: 40 }} />,
      title: 'Bot Speed',
      description: 'Powered by Groq LPU for instant, real-time AI responses',
      color: '#00d2ff',
    },
    {
      icon: <RobotIcon sx={{ fontSize: 40 }} />,
      title: 'Mini Intelligence',
      description: 'Compact but powerful AI models for smarter conversations',
      color: '#6366f1',
    },
    {
      icon: <AutoAwesomeIcon sx={{ fontSize: 40 }} />,
      title: 'Creative Mode',
      description: 'Mini Bot handles coding, poetry, and data with ease',
      color: '#a855f7',
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 40 }} />,
      title: 'Bot Privacy',
      description: 'Encrypted conversations keeping your data safe and local',
      color: '#ec4899',
    },
  ];

  const brandGradient = 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)';

  return (
    <Box sx={{ 
      minHeight: '100vh',
      width: '100vw',
      background: '#0f172a',
      color: 'white',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      <ParticlesBackground />
      
      {/* Navigation */}
      <AppBar 
        position="fixed" 
        sx={{ 
          background: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(99, 102, 241, 0.2)',
          zIndex: 1100,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <RobotIcon sx={{ color: '#6366f1' }} />
              <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: 1 }}>
                MINI BOT
              </Typography>
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
              <SignInButton mode="modal">
                <Button sx={{ color: 'white' }}>Sign In</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button variant="contained" sx={{ background: brandGradient }}>
                  Get Started
                </Button>
              </SignUpButton>
            </Box>

            <IconButton sx={{ display: { xs: 'block', md: 'none' }, color: 'white' }} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Section */}
      <Container maxWidth="xl" sx={{ pt: { xs: 15, md: 20 }, pb: 10 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Fade in timeout={1000}>
              <Box>
                <Typography variant="h1" sx={{ 
                  fontSize: { xs: '3.5rem', md: '5rem' },
                  fontWeight: 900,
                  mb: 2,
                  background: brandGradient,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  {animatedText}<span style={{ color: '#6366f1' }}>_</span>
                </Typography>
                <Typography variant="h4" sx={{ mb: 4, opacity: 0.8, fontWeight: 300 }}>
                  Small Bot. Big Conversation.
                </Typography>
                <Typography variant="body1" sx={{ mb: 6, fontSize: '1.2rem', maxWidth: 500, opacity: 0.7 }}>
                  Meet the world's fastest mini AI. Powered by Groq technology to deliver answers before you finish typing.
                </Typography>

                <Box sx={{ display: 'flex', gap: 2 }}>
                  <SignUpButton mode="modal">
                    <Button variant="contained" size="large" endIcon={<ArrowForwardIcon />} sx={{ background: brandGradient, px: 4, py: 1.5, borderRadius: '12px' }}>
                      Talk to Mini Bot
                    </Button>
                  </SignUpButton>
                </Box>
              </Box>
            </Fade>
          </Grid>

          <Grid item xs={12} md={6}>
            <Zoom in timeout={1200}>
              <Paper sx={{
                p: 3,
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(99, 102, 241, 0.3)',
                borderRadius: 4,
                animation: `${floatAnimation} 4s ease-in-out infinite`
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                   <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ff5f56' }} />
                   <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ffbd2e' }} />
                   <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#27c93f' }} />
                </Box>
                <Box sx={{ p: 2, bgcolor: 'rgba(0,0,0,0.2)', borderRadius: 2, mb: 2 }}>
                  <Typography variant="body2" sx={{ color: '#6366f1' }}>Mini Bot AI:</Typography>
                  <Typography variant="body1">I am online and ready to assist. What is your request?</Typography>
                </Box>
                <Box sx={{ p: 2, bgcolor: 'rgba(99, 102, 241, 0.1)', borderRadius: 2, textAlign: 'right' }}>
                  <Typography variant="body2" sx={{ color: 'white', opacity: 0.6 }}>User:</Typography>
                  <Typography variant="body1">Help me build a fast React app!</Typography>
                </Box>
              </Paper>
            </Zoom>
          </Grid>
        </Grid>
      </Container>

      {/* Features Grid */}
      <Container maxWidth="xl" sx={{ py: 10 }}>
        <Grid container spacing={4}>
          {features.map((f, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Paper sx={{
                p: 4,
                height: '100%',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                transition: '0.3s',
                '&:hover': { transform: 'translateY(-10px)', borderColor: f.color }
              }}>
                <Box sx={{ color: f.color, mb: 2 }}>{f.icon}</Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{f.title}</Typography>
                <Typography variant="body2" sx={{ opacity: 0.6 }}>{f.description}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Footer */}
      <Box sx={{ py: 6, textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <Typography variant="body2" sx={{ opacity: 0.5 }}>
          © 2025 MINI BOT AI. Powered by Groq LPU Technology.
        </Typography>
      </Box>
    </Box>
  );
};

export default LandingPage;