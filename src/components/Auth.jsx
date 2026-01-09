import React from 'react';
import { SignIn, SignUp, UserButton, useUser } from '@clerk/clerk-react';
import { 
  Box, 
  Typography, 
  Container, 
  Paper, 
  Avatar,
  Fade, 
  CircularProgress
} from '@mui/material';
import { SmartToy as RobotIcon } from '@mui/icons-material';
import ParticlesBackground from './animations/ParticlesBackground';

const AuthLayout = ({ children, title, subtitle }) => (
  <Box sx={{ 
    minHeight: '100vh', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <ParticlesBackground />
    <Fade in timeout={800}>
      <Container maxWidth="sm" sx={{ zIndex: 1, position: 'relative' }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <RobotIcon sx={{ fontSize: 60, color: '#6366f1', mb: 1 }} />
          <Typography variant="h4" sx={{ fontWeight: 800, color: 'white', letterSpacing: '-0.02em' }}>
            {title}
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)' }}>
            {subtitle}
          </Typography>
        </Box>

        <Paper elevation={24} sx={{ 
          p: 1, 
          borderRadius: 4, 
          bgcolor: 'rgba(30, 41, 59, 0.7)', 
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
          display: 'flex',
          justifyContent: 'center'
        }}>
          {children}
        </Paper>
      </Container>
    </Fade>
  </Box>
);

export const SignInPage = () => (
  <AuthLayout title="MINI BOT" subtitle="Sign in to chat with your AI assistant">
    <SignIn 
      routing="path"
      path="/sign-in"
      appearance={{
        variables: { colorPrimary: '#6366f1', colorText: 'white' },
        elements: {
          card: { boxShadow: 'none', background: 'transparent' },
          headerTitle: { color: 'white' },
          headerSubtitle: { color: 'rgba(255,255,255,0.6)' },
          socialButtonsBlockButton: { bgcolor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' },
          socialButtonsBlockButtonText: { color: 'white' },
          formFieldLabel: { color: 'white' },
          footerActionLink: { color: '#818cf8' }
        }
      }}
    />
  </AuthLayout>
);

export const SignUpPage = () => (
  <AuthLayout title="CREATE ACCOUNT" subtitle="Join Mini Bot and experience speed">
    <SignUp 
      routing="path"
      path="/sign-up"
      appearance={{
        variables: { colorPrimary: '#6366f1', colorText: 'white' },
        elements: {
          card: { boxShadow: 'none', background: 'transparent' },
          headerTitle: { color: 'white' },
          formFieldLabel: { color: 'white' },
          footerActionLink: { color: '#818cf8' }
        }
      }}
    />
  </AuthLayout>
);

export const UserProfile = () => {
  const { user } = useUser();
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Avatar src={user?.imageUrl} sx={{ width: 40, height: 40, border: '2px solid #6366f1' }}>
        {user?.firstName?.[0]}
      </Avatar>
      <UserButton />
    </Box>
  );
};

export const ProtectedRoute = ({ children }) => {
  const { isLoaded, isSignedIn } = useUser();
  if (!isLoaded) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: '#0f172a' }}>
      <CircularProgress sx={{ color: '#6366f1' }} />
    </Box>
  );
  return isSignedIn ? children : <SignInPage />;
};