import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  useTheme, 
  alpha,
  TextField,
} from "@mui/material";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import {
  SmartToy as BotIcon,
  Person as UserIcon,
  ContentCopy as CopyIcon,
  Refresh as RegenerateIcon,
  MoreVert as MoreIcon,
  Edit as EditIcon,
  Check as CheckIcon,
  ThumbUp as LikeIcon,
  ThumbDown as DislikeIcon,
  Share as ShareIcon,
} from "@mui/icons-material";

const ChatMessage = ({ 
  message, 
  onCopy, 
  onRegenerate, 
  onEdit, 
  onLike, 
  onDislike, 
  onShare
}) => {
  const theme = useTheme();
  const isBot = message.sender === "bot";
  const [anchorEl, setAnchorEl] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(message.text);
  const [copied, setCopied] = useState(false);
  const [showUserActions, setShowUserActions] = useState(false);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    if (onCopy) onCopy(message);
    setTimeout(() => setCopied(false), 2000);
    handleMenuClose();
  };

  const handleEditSave = () => {
    if (onEdit) onEdit(message, editedText);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditedText(message.text);
  };

  const handleLike = () => {
    if (onLike) onLike(message, 'like');
  };

  const handleDislike = () => {
    if (onDislike) onDislike(message, 'dislike');
  };

  const handleRegenerate = () => {
    if (onRegenerate) onRegenerate(message);
    handleMenuClose();
  };

  const handleShare = async () => {
    if (onShare) await onShare(message);
    handleMenuClose();
  };

  // Custom code block component
  const CodeBlock = ({ language, value }) => {
    const [copyCode, setCopyCode] = useState(false);

    const handleCopyCode = () => {
      navigator.clipboard.writeText(value);
      setCopyCode(true);
      setTimeout(() => setCopyCode(false), 2000);
    };

    return (
      <Box
        sx={{
          position: "relative",
          my: 1.5,
          borderRadius: 1,
          overflow: "hidden",
          border: `1px solid ${alpha("#000", 0.1)}`,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            bgcolor: "#1e1e1e",
            px: 2,
            py: 0.5,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: "#fff",
              fontFamily: "'Roboto Mono', monospace",
              fontSize: "0.75rem",
            }}
          >
            {language}
          </Typography>
          <Tooltip title={copyCode ? "Copied!" : "Copy code"}>
            <IconButton size="small" onClick={handleCopyCode} sx={{ color: "#fff" }}>
              {copyCode ? <CheckIcon fontSize="small" /> : <CopyIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
        </Box>
        <Box
          component="pre"
          sx={{
            margin: 0,
            padding: 2,
            backgroundColor: "#1e1e1e",
            color: "#fff",
            overflowX: "auto",
            fontFamily: "'Roboto Mono', monospace",
            fontSize: "0.85rem",
            lineHeight: 1.5,
          }}
        >
          <code>{value}</code>
        </Box>
      </Box>
    );
  };

  // Gray color scheme for bot actions
  const grayColor = theme.palette.mode === 'dark' 
    ? alpha(theme.palette.common.white, 0.23) 
    : alpha(theme.palette.common.black, 0.23);

  const grayHoverColor = theme.palette.mode === 'dark'
    ? alpha(theme.palette.common.white, 0.35)
    : alpha(theme.palette.common.black, 0.35);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: isBot ? "flex-start" : "flex-end",
        mb: 3,
        px: 2,
        position: "relative",
        "&:hover .user-message-actions": {
          opacity: 1,
          visibility: "visible",
        },
      }}
      onMouseEnter={() => !isBot && setShowUserActions(true)}
      onMouseLeave={() => !isBot && setShowUserActions(false)}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: isBot ? "row" : "row-reverse",
          alignItems: "flex-start",
          maxWidth: "80%",
          gap: 1,
          width: "100%",
        }}
      >
        <Avatar
          sx={{
            bgcolor: isBot
              ? alpha(theme.palette.primary.main, 0.08)
              : alpha(theme.palette.secondary.main, 0.08),
            color: isBot
              ? theme.palette.primary.main
              : theme.palette.secondary.main,
            width: 32,
            height: 32,
            mt: 0.5,
          }}
        >
          {isBot ? <BotIcon fontSize="small" /> : <UserIcon fontSize="small" />}
        </Avatar>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 2,
              bgcolor: isBot
                ? alpha(theme.palette.primary.main, 0.03)
                : alpha(theme.palette.secondary.main, 0.08),
              border: `1px solid ${
                isBot
                  ? alpha(theme.palette.primary.main, 0.08)
                  : alpha(theme.palette.secondary.main, 0.15)
              }`,
              position: "relative",
            }}
          >
            {/* Message Content */}
            {isEditing ? (
              <Box>
                <TextField
                  fullWidth
                  multiline
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  autoFocus
                  variant="outlined"
                  size="small"
                  sx={{ mb: 1 }}
                />
                <Box sx={{ display: "flex", gap: 1, justifyContent: "flex-end" }}>
                  <IconButton
                    size="small"
                    onClick={handleCancelEdit}
                    sx={{ fontSize: "0.875rem" }}
                  >
                    Cancel
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={handleEditSave}
                    sx={{
                      bgcolor: "primary.main",
                      color: "white",
                      "&:hover": { bgcolor: "primary.dark" },
                      fontSize: "0.875rem",
                    }}
                  >
                    Save
                  </IconButton>
                </Box>
              </Box>
            ) : (
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw, rehypeHighlight]}
                components={{
                  h1: ({ ...props }) => (
                    <Typography variant="h6" fontWeight="bold" gutterBottom {...props} />
                  ),
                  h2: ({ ...props }) => (
                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom {...props} />
                  ),
                  p: ({ ...props }) => (
                    <Typography variant="body1" paragraph sx={{ lineHeight: 1.6 }} {...props} />
                  ),
                  code({ inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || '');
                    
                    if (!inline && match) {
                      return (
                        <CodeBlock
                          language={match[1]}
                          value={String(children).replace(/\n$/, '')}
                        />
                      );
                    }
                    
                    return (
                      <code
                        style={{
                          backgroundColor: alpha("#000", 0.1),
                          padding: "2px 6px",
                          borderRadius: 4,
                          fontFamily: "'Roboto Mono', monospace",
                          fontSize: "0.85em",
                        }}
                        {...props}
                      >
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {message.text}
              </ReactMarkdown>
            )}
          </Paper>

          {/* Action buttons */}
          <Box
            className={isBot ? "bot-message-actions" : "user-message-actions"}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              mt: 1,
              justifyContent: isBot ? "flex-start" : "flex-end",
              // Bot actions: always visible
              ...(isBot ? {
                opacity: 1,
                visibility: "visible",
              } : {
                // User actions: only visible on hover
                opacity: showUserActions ? 1 : 0,
                visibility: showUserActions ? "visible" : "hidden",
                transition: "all 0.2s ease",
              }),
            }}
          >
            {isBot ? (
              // Bot message actions (always visible, gray color)
              <>
                <Tooltip title="Copy">
                  <IconButton
                    size="small"
                    onClick={handleCopy}
                    sx={{
                      width: 28,
                      height: 28,
                      color: grayColor,
                      bgcolor: 'transparent',
                      "&:hover": { 
                        bgcolor: alpha(grayColor, 0.1),
                        color: grayHoverColor,
                      },
                    }}
                  >
                    {copied ? (
                      <CheckIcon fontSize="small" />
                    ) : (
                      <CopyIcon fontSize="small" />
                    )}
                  </IconButton>
                </Tooltip>
                
                <Tooltip title="Regenerate">
                  <IconButton
                    size="small"
                    onClick={handleRegenerate}
                    sx={{
                      width: 28,
                      height: 28,
                      color: grayColor,
                      bgcolor: 'transparent',
                      "&:hover": { 
                        bgcolor: alpha(grayColor, 0.1),
                        color: grayHoverColor,
                      },
                    }}
                  >
                    <RegenerateIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                
                <Tooltip title="Like">
                  <IconButton
                    size="small"
                    onClick={handleLike}
                    sx={{
                      width: 28,
                      height: 28,
                      color: message.feedback === 'like' ? theme.palette.primary.main : grayColor,
                      bgcolor: 'transparent',
                      "&:hover": { 
                        bgcolor: alpha(grayColor, 0.1),
                        color: message.feedback === 'like' ? theme.palette.primary.dark : grayHoverColor,
                      },
                    }}
                  >
                    <LikeIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                
                <Tooltip title="Dislike">
                  <IconButton
                    size="small"
                    onClick={handleDislike}
                    sx={{
                      width: 28,
                      height: 28,
                      color: message.feedback === 'dislike' ? theme.palette.error.main : grayColor,
                      bgcolor: 'transparent',
                      "&:hover": { 
                        bgcolor: alpha(grayColor, 0.1),
                        color: message.feedback === 'dislike' ? theme.palette.error.dark : grayHoverColor,
                      },
                    }}
                  >
                    <DislikeIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                
                <IconButton
                  size="small"
                  onClick={handleMenuOpen}
                  sx={{
                    width: 28,
                    height: 28,
                    color: grayColor,
                    bgcolor: 'transparent',
                    "&:hover": { 
                      bgcolor: alpha(grayColor, 0.1),
                      color: grayHoverColor,
                    },
                  }}
                >
                  <MoreIcon fontSize="small" />
                </IconButton>
              </>
            ) : (
              // User message actions (only on hover)
              <>
                <Tooltip title="Edit">
                  <IconButton
                    size="small"
                    onClick={() => setIsEditing(true)}
                    sx={{
                      width: 28,
                      height: 28,
                      color: grayColor,
                      bgcolor: 'transparent',
                      "&:hover": { 
                        bgcolor: alpha(grayColor, 0.1),
                        color: grayHoverColor,
                      },
                    }}
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                
                <Tooltip title="Copy">
                  <IconButton
                    size="small"
                    onClick={handleCopy}
                    sx={{
                      width: 28,
                      height: 28,
                      color: grayColor,
                      bgcolor: 'transparent',
                      "&:hover": { 
                        bgcolor: alpha(grayColor, 0.1),
                        color: grayHoverColor,
                      },
                    }}
                  >
                    {copied ? (
                      <CheckIcon fontSize="small" />
                    ) : (
                      <CopyIcon fontSize="small" />
                    )}
                  </IconButton>
                </Tooltip>
                
                <IconButton
                  size="small"
                  onClick={handleMenuOpen}
                  sx={{
                    width: 28,
                    height: 28,
                    color: grayColor,
                    bgcolor: 'transparent',
                    "&:hover": { 
                      bgcolor: alpha(grayColor, 0.1),
                      color: grayHoverColor,
                    },
                  }}
                >
                  <MoreIcon fontSize="small" />
                </IconButton>
              </>
            )}
          </Box>
        </Box>
      </Box>

      {/* More Options Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 180,
            bgcolor: 'background.paper',
          },
        }}
      >
        {isBot ? (
          [
            <MenuItem key="copy" onClick={handleCopy}>
              <CopyIcon fontSize="small" sx={{ mr: 1.5, color: grayColor }} />
              <Typography sx={{ color: 'text.primary' }}>
                {copied ? "Copied!" : "Copy"}
              </Typography>
            </MenuItem>,
            <MenuItem key="regenerate" onClick={handleRegenerate}>
              <RegenerateIcon fontSize="small" sx={{ mr: 1.5, color: grayColor }} />
              <Typography sx={{ color: 'text.primary' }}>Regenerate</Typography>
            </MenuItem>,
            <MenuItem key="share" onClick={handleShare}>
              <ShareIcon fontSize="small" sx={{ mr: 1.5, color: grayColor }} />
              <Typography sx={{ color: 'text.primary' }}>Share</Typography>
            </MenuItem>,
            <Box key="divider" sx={{ height: 1, bgcolor: 'divider', my: 0.5 }} />,
            <MenuItem key="like" onClick={handleLike}>
              <LikeIcon fontSize="small" sx={{ mr: 1.5, color: grayColor }} />
              <Typography sx={{ color: 'text.primary' }}>Like</Typography>
            </MenuItem>,
            <MenuItem key="dislike" onClick={handleDislike}>
              <DislikeIcon fontSize="small" sx={{ mr: 1.5, color: grayColor }} />
              <Typography sx={{ color: 'text.primary' }}>Dislike</Typography>
            </MenuItem>,
          ]
        ) : (
          [
            <MenuItem key="edit" onClick={() => setIsEditing(true)}>
              <EditIcon fontSize="small" sx={{ mr: 1.5, color: grayColor }} />
              <Typography sx={{ color: 'text.primary' }}>Edit</Typography>
            </MenuItem>,
            <MenuItem key="copy-user" onClick={handleCopy}>
              <CopyIcon fontSize="small" sx={{ mr: 1.5, color: grayColor }} />
              <Typography sx={{ color: 'text.primary' }}>
                {copied ? "Copied!" : "Copy"}
              </Typography>
            </MenuItem>,
            <MenuItem key="share-user" onClick={handleShare}>
              <ShareIcon fontSize="small" sx={{ mr: 1.5, color: grayColor }} />
              <Typography sx={{ color: 'text.primary' }}>Share</Typography>
            </MenuItem>,
          ]
        )}
      </Menu>
    </Box>
  );
};

export default ChatMessage;