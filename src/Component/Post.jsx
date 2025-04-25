import React, { useState, useEffect, useRef } from "react";
import "../App.css";
import CommentForm from "./CommentForm.jsx";
import { socket } from "../App"; 
import "../block_posts.css";
import VisibilityIcon from '@mui/icons-material/Visibility';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ListItemIcon from '@mui/material/ListItemIcon';
import BlockIcon from '@mui/icons-material/Block';
import PushPinIcon from '@mui/icons-material/PushPin';


// Material UI imports
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import Fade from '@mui/material/Fade';

// Material UI Icons
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShareIcon from '@mui/icons-material/Share';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CommentIcon from '@mui/icons-material/Comment';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import CloseIcon from '@mui/icons-material/Close';

// Import default profile image
import defaultProfilePic from "../assets/default-picture.png";

const Post = ({ post, type, loadPosts, connections}) => {
  // Keep all your existing state variables
  const [showModal, setShowModal] = useState(false);
  const [showTags, setShowTags] = useState(post.reactions.length > 0);
  const [comments, setComments] = useState(parseInt(post._count.children));
  const [updateMessage, setUpdateMessage] = useState(""); 
  const [isLoaded, setIsLoaded] = useState(false);
  const [postComments, setPostComments] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(post.content);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAuthorBlocked, setIsAuthorBlocked] = useState(false);
  
  // New state for enhanced UI
  const [shareModal, setShareModalVis] = useState(false);
  const [blockModal, setBlockModal] = useState(false);
  const [userToBlock, setUserToBlock] = useState("");
  const [userToBlockID, setUserToBlockID] = useState("");
  const [menuAnchorEl, setMenuAnchorEl] = useState(null);
  const [blockedUsers, setBlockedUsers] = useState(
    JSON.parse(localStorage.getItem("blockedUsers")) || []
  );
  


  const [isPinned, setIsPinned] = useState(() => {
    const stored = JSON.parse(localStorage.getItem("pinnedPostIds") || "[]");
    return stored.includes(post.id);
  });
  

  const togglePin = () => {
    const stored = JSON.parse(localStorage.getItem("pinnedPostIds") || "[]");
    let updated;
  
    if (stored.includes(post.id)) {
      updated = stored.filter(id => id !== post.id);
      setIsPinned(false);
    } else {
      updated = [...stored, post.id];
      setIsPinned(true);
    }
  
    localStorage.setItem("pinnedPostIds", JSON.stringify(updated));
    loadPosts(); // 👈 This triggers the parent to re-sort and re-render immediately
  };
  

  


  const [isMobile, setIsMobile] = useState(window.innerWidth < 690);
  const [isSmall, setIsSmall] = useState(window.innerWidth < 426);

  useEffect(() => {
    const handleResize = () => {
      const currentWidth = window.innerWidth;
      setIsMobile(currentWidth < 690);
      setIsSmall(currentWidth < 426);
    };

    window.addEventListener("resize", handleResize);
    // Run once on mount to catch any late render mismatches
    handleResize();

    loadFriends();

    console.log("POSTS:", post);

    return () => window.removeEventListener("resize", handleResize);
  }, []);


  // User refs for friends
  const [friendID, setFriendID] = useState([]);
  const uniqueFriends = [...new Map(friendID.map(friend => [friend.id, friend])).values()];

  const loadFriends = () => {

    const apiUrl = `${process.env.REACT_APP_API_PATH}/connections?anyUserID=${userID}`;

    console.log("🔄 Fetching friends list from:", apiUrl);
    console.log("🔑 Using token:", sessionStorage.getItem("token"));

    fetch(apiUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
    })
        .then((res) => {
          console.log("📡 Response status:", res.status);
          if (res.status === 401) {
            console.error("❌ Unauthorized (401).");
            return;
          }
          if (!res.ok) {
            throw new Error(`HTTP error! Status: ${res.status}`);
          }
          return res.json();
        })
        .then(
            (result) => {
              console.log("✅ Friends list fetched successfully:", result);
              setIsLoaded(true);
              let connect = result[0];
              for (let i = 0; i < connect.length; i++){
                let element = connect[i];
                if((element.attributes.status === "active") && (element.attributes.type === "friend")){
                  if(!(element.fromUserID.toString() === userID)){
                    //console.log(element.fromUserID.toString())
                    //console.log(element)
                    if (!friendID.some(friend => friend.id === element.fromUserID.toString())) {
                      setFriendID(prev => [...prev, element.fromUser]);
                    }
                    console.log("Added")
                  }
                  else{
                    //console.log(element.toUserID.toString())
                    //console.log(element)
                    if (!friendID.some(friend => friend.id === element.toUserID.toString())) {
                      setFriendID(prev => [...prev, element.toUser]);
                    }
                    console.log("Added")
                  }
                }
              }
            },
            (error) => {
              console.error("❌ Error fetching friends list:", error);
              setIsLoaded(true);
              alert("Error fetching friends list! Check console for details.");
            }
        );
  };
  
  // Get user ID and token
  const token = sessionStorage.getItem("token");
  const userID = sessionStorage.getItem("user");
  const isCurrentUserAuthor = userID && post.authorID.toString() === userID.toString();
  
  // Check if user has liked this post
  const hasUserLiked = () => {
    if (!userID) return false;
    return post.reactions.some(reaction => 
      reaction.reactorID.toString() === userID.toString()
    );
  };
  
  useEffect(() => {
    if (blockedUsers.includes(post.authorID.toString())) {
      setIsAuthorBlocked(true);
      console.log(post.authorID, "is blocked, hiding post...");
      console.log("blocked post id:", post.id);
    }
  }, [blockedUsers, post.authorID]);

  // Define the maximum length before truncation
  const MAX_CONTENT_LENGTH = 300;
  
  // Check if post is long enough to need truncation
  const isLongContent = post.content.length > MAX_CONTENT_LENGTH;

  // Function to get truncated or full content
  const getTruncatedContent = () => {
    if (!isLongContent || isExpanded) {
      return post.content;
    }
    return post.content.substring(0, MAX_CONTENT_LENGTH) + "...";
  };

  // Function to edit a post - keeping your existing logic
  const editPost = () => {
    const apiUrl = `${process.env.REACT_APP_API_PATH}/posts/${post.id}`;

    fetch(apiUrl, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
      body: JSON.stringify({
        authorID: parseInt(sessionStorage.getItem("user")),
        content: editedContent,
        attributes: post.attributes || {},
      }),
    })
      .then((res) => {
        if (!res.ok) {
          return res.text().then((text) => {
            throw new Error(`HTTP error! Status: ${res.status}, Response: ${text}`);
          });
        }
        return res.json();
      })
      .then(() => {
        setIsEditing(false);
        setUpdateMessage("Post updated successfully! ✅");

        setTimeout(() => {
          const messageElement = document.querySelector(".update-message");
          if (messageElement) {
            messageElement.classList.add("success", "show");
            setTimeout(() => {
              messageElement.classList.remove("show");
              setUpdateMessage("");
            }, 3000);
          }
        }, 100);

        loadPosts();
      })
      .catch((error) => {
        setUpdateMessage("Error updating post ❌");
        console.error("Error:", error);

        setTimeout(() => {
          const messageElement = document.querySelector(".update-message");
          if (messageElement) {
            messageElement.classList.add("error", "show");
            setTimeout(() => {
              messageElement.classList.remove("show");
              setUpdateMessage("");
            }, 3000);
          }
        }, 100);
      });
  };

  const getUserInfo = (author) => {
    if (author.attributes) {
      return {
        username: author.attributes.username || "Unknown User",
        profilePic: author.attributes.picture || defaultProfilePic,
      };
    }
    return { username: "Unknown User", profilePic: defaultProfilePic };
  };

  // Handle menu open
  const handleMenuOpen = (event) => {
    setMenuAnchorEl(event.currentTarget);
  };
  
  // Handle menu close
  const handleMenuClose = () => {
    setMenuAnchorEl(null);
  };

  const tagPost = (tag, thisPostID) => {
    const currentUserID = sessionStorage.getItem("user");
    if (!currentUserID) return;
    
    // Find the appropriate reaction to delete - namely, the one from the current user
    let userReaction = -1;
    post.reactions.forEach((reaction) => {
      if (reaction.reactorID.toString() === currentUserID.toString()) {
        userReaction = reaction.id;
      }
    });

    // If there is one, delete it.
    if (userReaction >= 0) {
      fetch(
        process.env.REACT_APP_API_PATH + "/post-reactions/" + userReaction,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + sessionStorage.getItem("token"),
          },
        }
      ).then(
        (result) => {
          loadPosts();
        },
        (error) => {
          alert("error!" + error);
        }
      );
    } else {
      fetch(process.env.REACT_APP_API_PATH + "/post-reactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
        body: JSON.stringify({
          reactorID: currentUserID,
          postID: thisPostID,
          name: "like",
        }),
      }).then(
        (result) => {
          loadPosts();
        },
        (error) => {
          alert("error!" + error);
        }
      );
    }
  };

  const loadComments = () => {
    if (sessionStorage.getItem("token")) {
      let url = process.env.REACT_APP_API_PATH + "/posts?parentID=" + post.id;

      fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
      })
        .then((res) => res.json())
        .then((result) => {
          if (result) {
            setIsLoaded(true);
            setPostComments(result[0]);
            setComments(result[0].length);
          }
        })
        .catch((err) => {
          setIsLoaded(true);
          console.log("ERROR loading posts");
        });
    }
  };

  // Format date in a more user-friendly way
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      // Today - show time
      return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      });
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    }
  };

  // Load comments when showing the modal
  useEffect(() => {
    if (showModal) {
      loadComments();
    }
  }, [showModal]);

  const [showUpdateMessage, setShowUpdateMessage] = useState(false);
  
  const handleShare = (toUserID, link) => {
    const currentUserID = sessionStorage.getItem("user");
    if (!currentUserID) return;
    
    const payload = {
      fromUserID: parseInt(currentUserID),
      toUserID: parseInt(toUserID),
      message: "Post by: @" + post.author?.attributes?.username + " => " + link,
    };

    if (typeof socket !== 'undefined') {
      socket.emit("/chat/send", payload);
      setShowUpdateMessage(true);
      setTimeout(() => setShowUpdateMessage(false), 3000);
      return;
    } else {
      console.error("Socket not available for sharing");
    }
  };

  const handleClickBlock = () => {
    console.log("blocking post with id", post.id);
    
    // Get the current user ID
    const userId = sessionStorage.getItem("user");
    if (!userId) return;

    // Get the hidden posts for the current user or initialize an empty list
    const hiddenPosts = JSON.parse(sessionStorage.getItem("hiddenPosts")) || {};

    // Ensure there's an array for the current user
    if (!hiddenPosts[userId]) {
      hiddenPosts[userId] = [];
    }

    // Add the post ID to the user's hidden posts list if not already present
    if (!hiddenPosts[userId].includes(post.id)) {
      hiddenPosts[userId].push(post.id);
    }

    // Save back to sessionStorage
    sessionStorage.setItem("hiddenPosts", JSON.stringify(hiddenPosts));
    
    window.location.reload(); // Refresh to update UI
  };

  const handleBlock = async (id) => {
    let blocked = false;

    for (let element of connections) {
      const fromUser = element.fromUserID.toString();
      const toUser = element.toUserID.toString();

      if (
          (fromUser === userID && toUser === id.toString()) ||
          (toUser === userID && fromUser === id.toString())
      ) {
        try {
          const res = await fetch(
              `${process.env.REACT_APP_API_PATH}/connections/${element.id}`,
              {
                method: "PATCH",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: "Bearer " + token,
                },
                body: JSON.stringify({
                  fromUserID: parseInt(userID),
                  toUserID: parseInt(id),
                  attributes: {
                    type: "friend",
                    status: "blocked",
                  },
                }),
              }
          );
          const data = await res.json();
          alert(element.toUser.attributes?.username + " has been blocked.");
          window.location.reload();
          blocked = true;
          break; // Exit loop early after blocking
        } catch (error) {
          alert("Error blocking friend!");
          return; // exit if failed
        }
      }
    }

    if (!blocked) {
      try {
        const res = await fetch(`${process.env.REACT_APP_API_PATH}/connections/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
          body: JSON.stringify({
            fromUserID: parseInt(userID),
            toUserID: parseInt(id),
            attributes: {
              type: "friend",
              status: "blocked",
            },
          }),
        });
        const data = await res.json();
        alert("User has been blocked.");
        window.location.reload();
      } catch (error) {
        alert("Error blocking user!");
      }
    }
  };

  // Get user info
  const { username, profilePic } = getUserInfo(post.author);
  
  // Check if post should be hidden
  const [isHidden, setIsHidden] = useState(false);
  
  // Retrieve hidden posts from sessionStorage
  useEffect(() => {
    const hiddenPosts = JSON.parse(sessionStorage.getItem("hiddenPosts")) || {};
    const currentUserID = sessionStorage.getItem("user");
    if (currentUserID && hiddenPosts[currentUserID]?.includes(post.id)) {
      setIsHidden(true);
    }
  }, []);
  
  const unblockHandler = () => {
    console.log("unblocking post with id", post.id);
    setIsHidden(false);

    // Get the current user ID
    const userId = sessionStorage.getItem("user");

    // Get the hidden posts for the current user or initialize an empty list
    const hiddenPosts = JSON.parse(sessionStorage.getItem("hiddenPosts")) || {};

    // If the user has hidden posts, remove this one
    if (hiddenPosts[userId]) {
      hiddenPosts[userId] = hiddenPosts[userId].filter(id => id !== post.id);
    }

    // Save back to sessionStorage
    sessionStorage.setItem("hiddenPosts", JSON.stringify(hiddenPosts));
  };

  const deletePost = (postID) => {
    const currentUserID = sessionStorage.getItem("user");
    if (!currentUserID) return;
    
    if (window.confirm("Are you sure you want to delete this post?")) {
      fetch(`${process.env.REACT_APP_API_PATH}/posts/${postID}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Failed to delete post");
          }
          alert("Post deleted successfully!");
          loadPosts();
        })
        .catch((error) => {
          alert("Error deleting post: " + error.message);
        });
    }
  };

  // Skip rendering if user is blocked
  if (isAuthorBlocked) {
    return null;
  }

  // NEW IMPROVED UI RETURN
  return (
    <Card 
  className={`${type} postbody`} 
  elevation={0}
  sx={{
    position: "relative",
    marginBottom: type === "commentlist" ? "16px" : "28px", // Smaller margin for comments
    maxWidth: type === "commentlist" ? "100%" : "1500px",
    width: type === "commentlist" ? "100%" : (isSmall ? "100%" : "85%"),
    minWidth: type === "commentlist" ? "auto" : "initial",
    borderRadius: type === "commentlist" ? "16px" : "36px", // Smaller radius for comments
    background: type === "commentlist" 
      ? "linear-gradient(145deg, #2d304d, #242638)" // Slightly darker for comments
      : "linear-gradient(145deg, #323454, #242638)",
    boxShadow: type === "commentlist" 
      ? "0 8px 16px rgba(0,0,0,0.2)" // Smaller shadow for comments
      : "0 12px 30px rgba(0,0,0,0.25)",
    overflow: "visible",
    transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
    border: "1px solid rgba(187, 134, 252, 0.15)",
    backdropFilter: "blur(8px)",
    transform: "translateY(0)",
    '&:hover': {
      transform: type === "commentlist" ? "translateY(-3px)" : "translateY(-6px)", // Smaller hover effect for comments
      boxShadow: type === "commentlist"
        ? "0 10px 20px rgba(187, 134, 252, 0.15)"
        : "0 15px 35px rgba(187, 134, 252, 0.2)",
      borderColor: "rgba(187, 134, 252, 0.3)"
    }
  }}
>

      {/* Floating accent shape */}
      <Box sx={{
        position: "absolute",
        top: -50,
        right: -50,
        width: "150px",
        height: "150px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(187,134,252,0.15) 0%, rgba(187,134,252,0) 70%)",
        zIndex: 0
      }} />
      
      {/* Hidden post overlay */}
      {isHidden && (
        <Box sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(40, 40, 60, 0.95)",
          zIndex: 7,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          backdropFilter: "blur(8px)"
        }}>
          <VisibilityOffIcon sx={{ fontSize: 48, color: "#bb86fc", mb: 2 }} />
          <Typography variant="h6" sx={{ color: "#e0e0e0", mb: 3 }}>
            Post Hidden
          </Typography>
          <Button 
            variant="outlined"
            onClick={unblockHandler}
            startIcon={<VisibilityIcon />}
            sx={{
              zIndex: 15,
              color: "#bb86fc",
              borderColor: "#bb86fc",
              borderRadius: "24px",
              px: 3,
              '&:hover': {
                bgcolor: "rgba(187, 134, 252, 0.1)",
                borderColor: "#bb86fc"
              }
            }}
          >
            Unhide Post
          </Button>
        </Box>
      )}
      
  
      {/* Post Header with new design */}
      <Box sx={{
        display: "flex",
        alignItems: "center",
        p: 3,
        pb: 0,
        position: "relative",
        zIndex: 1
      }}>
        <Avatar 
          src={profilePic}
          alt={username}
          sx={{ 
            width: 86, 
            height: 86,
            border: "2px solid #bb86fc",
            boxShadow: "0 0 0 3px rgba(187, 134, 252, 0.3)",
            mr: 2
          }}
        />
        
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="subtitle1" sx={{ 
            fontWeight: 600, 
            fontSize: "1.5rem",
            color: "#fff",
            lineHeight: 1.3
          }}>
            {username}
          </Typography>
          <Typography variant="caption" sx={{ 
            color: "rgba(255,255,255,0.6)",
            display: "flex",
            alignItems: "center",
            gap: "4px"
          }}>
            <AccessTimeIcon fontSize="inherit" />
            {formatDate(post.created)}
          </Typography>
        </Box>
        
        <IconButton 
          aria-label="settings" 
          onClick={handleMenuOpen}
          sx={{ 
            color: "rgba(255,255,255,0.7)",
            '&:hover': {
              color: "#bb86fc",
              bgcolor: "rgba(187, 134, 252, 0.1)"
            }
          }}
        >
          <MoreVertIcon />
        </IconButton>
      </Box>
  
      {/* Context Menu */}
      <Menu
  id="post-menu"
  anchorEl={menuAnchorEl}
  keepMounted
  open={Boolean(menuAnchorEl)}
  onClose={handleMenuClose}
  PaperProps={{
    sx: {
      bgcolor: '#8D8AA2', 
      borderRadius: '12px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
      minWidth: '200px',
      overflow: 'hidden',
      '& .MuiMenuItem-root': {
        padding: '10px 16px'
      }
    }
  }}
>
  {isCurrentUserAuthor && (
    <MenuItem 
      onClick={() => {
        setIsEditing(true);
        handleMenuClose();
      }}
      sx={{
        color: '#fff',
        '&:hover': {
          bgcolor: 'rgba(255,255,255,0.2)'
        }
      }}
    >
      <ListItemIcon sx={{ color: '#fff' }}>
        <EditIcon fontSize="small" />
      </ListItemIcon>
      <Typography variant="body2">Edit Post</Typography>
    </MenuItem>
  )}
  {isCurrentUserAuthor && (
    <MenuItem 
      onClick={() => {
        deletePost(post.id);
        handleMenuClose();
      }}
      sx={{
        color: '#fff',
        '&:hover': {
          bgcolor: 'rgba(255,90,90,0.3)'
        }
      }}
    >
      <ListItemIcon sx={{ color: '#fff' }}>
        <DeleteOutlineIcon fontSize="small" />
      </ListItemIcon>
      <Typography variant="body2">Delete Post</Typography>
    </MenuItem>
  )}
        {/*
  {!isCurrentUserAuthor && sessionStorage.getItem("user") && (
    <MenuItem 
      onClick={() => {
        setUserToBlockID(post.authorID);
        setUserToBlock(username);
        setBlockModal(true);
        handleMenuClose();
      }}
      sx={{
        color: '#fff',
        '&:hover': {
          bgcolor: 'rgba(255,90,90,0.3)'
        }
      }}
    >
      <ListItemIcon sx={{ color: '#fff' }}>
        <BlockIcon fontSize="small" />
      </ListItemIcon>
      <Typography variant="body2">Block User</Typography>
    </MenuItem>
  )}*/}
  <MenuItem 
    onClick={handleClickBlock}
    sx={{
      color: '#fff',
      '&:hover': {
        bgcolor: 'rgba(255,214,90,0.3)'
      }
    }}
  >
    <ListItemIcon sx={{ color: '#fff' }}>
      <VisibilityOffIcon fontSize="small" />
    </ListItemIcon>
    <Typography variant="body2">Hide Post</Typography>
  </MenuItem>
</Menu>
  
      {/* Post Content */}
      <Box sx={{ px: 3, pb: 2, position: "relative", zIndex: 1 }}>
        {isEditing ? (
          <Box sx={{ my: 2 }}>
            <TextField
              fullWidth
              multiline
              rows={4}
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: "#e0e0e0",
                  bgcolor: "rgba(255,255,255,0.05)",
                  borderRadius: "16px",
                  '& fieldset': {
                    borderColor: "rgba(255,255,255,0.1)"
                  },
                  '&:hover fieldset': {
                    borderColor: "rgba(187, 134, 252, 0.3)"
                  }
                }
              }}
            />
            <Box sx={{ display: "flex", gap: 2, mt: 2, justifyContent: "flex-end" }}>
              <Button
                variant="contained"
                onClick={editPost}
                disabled={editedContent === post.content}
                sx={{ 
                  bgcolor: "#bb86fc",
                  borderRadius: "24px",
                  px: 3,
                  '&:hover': {
                    bgcolor: "#a971f5"
                  }
                }}
              >
                Save
              </Button>
              <Button
                variant="outlined"
                onClick={() => setIsEditing(false)}
                sx={{ 
                  color: "#bb86fc",
                  borderColor: "#bb86fc",
                  borderRadius: "24px",
                  px: 3,
                  '&:hover': {
                    bgcolor: "rgba(187, 134, 252, 0.1)"
                  }
                }}
              >
                Cancel
              </Button>
            </Box>
          </Box>
        ) : (
          <>
            {post.attributes && post.attributes.image && (
              <Box sx={{ 
                mb: 3, 
                borderRadius: "16px", 
                overflow: "hidden",
                boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
                position: "relative",
                '&:after': {
                  content: '""',
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.3) 100%)"
                }
              }}>
                <img 
                  src={post.attributes.image} 
                  alt="Post content" 
                  style={{ 
                    width: "100%", 
                    height: "auto",
                    objectFit: "cover",
                    display: "block"
                  }} 
                />
              </Box>
            )}
            <Typography 
              variant="body1" 
              component="p"
              sx={{ 
                color: "rgba(255,255,255,0.9)", 
                lineHeight: 1.7,
                fontSize: "1.8rem",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                mb: 2
              }}
            >
              {getTruncatedContent()}
            </Typography>
            
            {isLongContent && (
              <Button
                size="small"
                onClick={() => setIsExpanded(!isExpanded)}
                sx={{ 
                  color: "#bb86fc", 
                  mt: 1,
                  px: 2,
                  py: 0.5,
                  borderRadius: "16px",
                  bgcolor: "rgba(187, 134, 252, 0.1)",
                  '&:hover': {
                    bgcolor: "rgba(187, 134, 252, 0.2)"
                  }
                }}
              >
                {isExpanded ? "Show less" : "Show more"}
              </Button>
            )}
            
            {/* Tags if available */}
            {post.attributes && post.attributes.tags && post.attributes.tags.length > 0 && (
              <Box sx={{ 
                display: "flex", 
                flexWrap: "wrap", 
                gap: 1,
                mt: 2 
              }}>
                {post.attributes.tags.map((tag, index) => (
                  <Chip
                    key={index}
                    label={`#${tag}`}
                    size="small"
                    sx={{ 
                      bgcolor: "rgba(187, 134, 252, 0.15)",
                      color: "#d0bfff",
                      borderRadius: "16px",
                      '&:hover': {
                        bgcolor: "rgba(187, 134, 252, 0.25)"
                      }
                    }}
                  />
                ))}
              </Box>
            )}
          </>
        )}
      </Box>
  
      {/* Post Actions - Redesigned */}
      <Box sx={{ 
  px: 3,
  py: 1.5,
  borderTop: "1px solid rgba(255,255,255,0.08)",
  display: "flex",
  flexDirection: type === "commentlist" ? "column" : "row", // Stack vertically for comments
  gap: type === "commentlist" ? 1 : 0, // Add gap for stacked layout
  justifyContent: "space-between",
  position: "relative",
  zIndex: 1
}}>
  {/* First row of buttons */}
  <Box sx={{ 
    display: "flex", 
    flexWrap: "wrap", // Allow wrapping on small screens
    gap: 1,
    width: "100%",
    justifyContent: type === "commentlist" ? "flex-start" : "flex-start" 
  }}>
    {/* Pin button - hide for nested comments */}
    {type !== "commentlist" && (
      <Button
        startIcon={
          <PushPinIcon sx={{ 
            color: isPinned ? "#ffe066" : "rgba(255,255,255,0.6)",
            fontSize: type === "commentlist" ? "1.2rem" : "1.4rem" // Smaller for comments
          }} />
        }
        onClick={togglePin}
        sx={{
          color: isPinned ? "#ffe066" : "rgba(255,255,255,0.7)",
          textTransform: "none",
          borderRadius: "24px",
          padding: type === "commentlist" ? "4px 8px" : "6px 12px", // Smaller padding for comments
          minWidth: type === "commentlist" ? "auto" : "64px", // Smaller width for comments
          '&:hover': {
            bgcolor: "rgba(255, 224, 102, 0.1)"
          }
        }}
      >
        {(type !== "commentlist" && !isMobile) ? (isPinned ? "Pinned" : "Pin") : ""}
      </Button>
    )}

    <Button 
      startIcon={
        hasUserLiked() ? (
          <FavoriteIcon sx={{ 
            color: "#ff4081",
            fontSize: type === "commentlist" ? "1.2rem" : "1.4rem" // Smaller for comments
          }} />
        ) : (
          <FavoriteBorderIcon sx={{ 
            color: "rgba(255,255,255,0.6)",
            fontSize: type === "commentlist" ? "1.2rem" : "1.4rem" // Smaller for comments
          }} />
        )
      }
      onClick={() => tagPost("like", post.id)}
      sx={{
        color: hasUserLiked() ? "#ff4081" : "rgba(255,255,255,0.7)",
        textTransform: "none",
        borderRadius: "24px",
        padding: type === "commentlist" ? "4px 8px" : "6px 12px", // Smaller padding for comments
        minWidth: type === "commentlist" ? "auto" : "64px", // Smaller width for comments
        fontSize: type === "commentlist" ? "0.9rem" : "1.3rem", // Smaller font for comments
        '&:hover': {
          bgcolor: "rgba(255, 64, 129, 0.1)"
        }
      }}
    >
      {post.reactions.length} {(!isMobile && type !== "commentlist") ? `${post.reactions.length === 1 ? "Like" : "Likes"}` : ""}
    </Button>
    
    <Button 
      startIcon={
        <CommentIcon sx={{ 
          color: showModal ? "#5BFE63" : "rgba(255,255,255,0.6)",
          fontSize: type === "commentlist" ? "1.2rem" : "1.4rem" // Smaller for comments
        }} />
      }
      onClick={() => setShowModal(!showModal)}
      sx={{
        color: showModal ? "#5BFE63" : "rgba(255,255,255,0.7)",
        textTransform: "none",
        borderRadius: "24px",
        padding: type === "commentlist" ? "4px 8px" : "6px 12px", // Smaller padding for comments
        minWidth: type === "commentlist" ? "auto" : "64px", // Smaller width for comments
        fontSize: type === "commentlist" ? "0.9rem" : "1.3rem", // Smaller font for comments
        '&:hover': {
          bgcolor: "rgba(91, 254, 99, 0.1)"
        }
      }}
    >
      {comments} {(!isMobile && type !== "commentlist") ? `${comments === 1 ? "Comment" : "Comments"}` : ""}
    </Button>
  
    <Button 
      startIcon={
        <ShareIcon sx={{ 
          color: "rgba(255,255,255,0.6)",
          fontSize: type === "commentlist" ? "1.2rem" : "1.4rem" // Smaller for comments
        }} />
      }
      onClick={() => {
        setShareModalVis(true);
        // Call loadFriends if you have that function
      }}
      sx={{
        color: "rgba(255,255,255,0.7)",
        textTransform: "none",
        borderRadius: "24px",
        padding: type === "commentlist" ? "4px 8px" : "6px 12px", // Smaller padding for comments
        minWidth: type === "commentlist" ? "auto" : "64px", // Smaller width for comments
        fontSize: type === "commentlist" ? "0.9rem" : "1.3rem", // Smaller font for comments
        marginLeft: type === "commentlist" ? 0 : "auto", // Push to right for main posts
        '&:hover': {
          bgcolor: "rgba(187, 134, 252, 0.1)"
        }
      }}
    >
      {(!isMobile && type !== "commentlist") ? "Share" : ""}
    </Button>
  </Box>
</Box>
  
      {/* Comments Section */}
      <Collapse sx={{ width: "100%" }} in={showModal} timeout="auto" unmountOnExit>
  <Box sx={{ 
    p: 3,
    bgcolor: "rgba(0,0,0,0.15)",
    borderTop: "1px solid rgba(255,255,255,0.05)",
    width: "100%",
    maxWidth: "100%",
    overflowX: "visible" // Ensure horizontal overflow is visible
  }}>
          <CommentForm
            parent={post.id}
            loadPosts={loadPosts}
            loadComments={loadComments}
          />
          
          <Box sx={{ 
  mt: 3, 
  width: "100%",
  position: "relative",
  overflowX: "visible" // Ensure child elements can overflow
}}>
  {postComments && postComments.length > 0 ? (
    postComments.map((comment) => (
      <Post
        key={comment.id}
        post={comment}
        type="commentlist"
        loadPosts={loadComments}
        connections={connections}
      />
    ))
  ) : (
    <Typography 
      variant="body2" 
      align="center" 
      sx={{ 
        color: "rgba(190, 59, 59, 0.5)", 
        p: 3,
        fontStyle: "italic"
      }}
    >
      No comments yet. Be the first to comment!
    </Typography>
  )}
</Box>
        </Box>
      </Collapse>
  
      {/* Share Modal */}
      {shareModal && (
        <Box sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          bgcolor: "rgba(0,0,0,0.85)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000,
          backdropFilter: "blur(8px)"
        }}>
          <Card sx={{
            width: "90%",
            maxWidth: "500px",
            maxHeight: "90vh",
            overflow: "auto",
            borderRadius: "24px",
            bgcolor: "#252538",
            boxShadow: "0 15px 40px rgba(0,0,0,0.4)",
            border: "1px solid rgba(187, 134, 252, 0.2)"
          }}>
            <CardHeader
              title={
                <Typography variant="h6" sx={{ color: "#fff", fontWeight: 600 }}>
                  Share with Friends
                </Typography>
              }
              action={
                <IconButton 
                  onClick={() => setShareModalVis(false)}
                  sx={{ color: "rgba(255,255,255,0.7)" }}
                >
                  <CloseIcon />
                </IconButton>
              }
              sx={{ 
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                pb: 1.5
              }}
            />
            
            <CardContent>
              <Box sx={{ 
                display: "flex", 
                flexDirection: "column", 
                gap: 1.5,
                p: 1 
              }}>
                {uniqueFriends.map((friend, index) => (
                  <Button
                    key={friend.attributes?.username || index}
                    variant="outlined"
                    startIcon={
                      <Avatar 
                        src={friend.attributes?.picture || defaultProfilePic}
                        alt={friend.attributes?.username}
                        sx={{ width: 32, height: 32 }}
                      />
                    }
                    onClick={() => handleShare(friend.id, "https://webdev.cse.buffalo.edu/hci/teams/altf4/topic/" + post.attributes?.topic)}
                    sx={{
                      color: "#e0e0e0",
                      borderColor: "rgba(187, 134, 252, 0.3)",
                      borderRadius: "28px",
                      justifyContent: "flex-start",
                      px: 3,
                      py: 1.5,
                      textTransform: "none",
                      '&:hover': {
                        borderColor: "rgba(187, 134, 252, 0.5)",
                        bgcolor: "rgba(187, 134, 252, 0.05)"
                      }
                    }}
                  >
                    <Box sx={{ textAlign: "left", flexGrow: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {friend.attributes?.username || friend.email}
                      </Typography>
                    </Box>
                  </Button>
                ))}

                {showUpdateMessage && (
                    <div style={{
                      backgroundColor: "#28A745",
                      display: "inline-block",
                      padding: "1vmin",
                      paddingTop: "0.5vmin",
                      paddingBottom: "0.5vmin",
                      borderRadius: "10px",
                      fontFamily: "Fira Code, serif",
                      boxShadow: "2px 2px 2px dimgrey",
                      margin: "0 auto",
                    }}>
                      <p style={{color: "#ffffff", margin: 0, fontSize: "3vmin"}}>Sent!</p>
                    </div>
                )}
                
                {uniqueFriends.length === 0 && (
                  <Typography 
                    variant="body2" 
                    align="center" 
                    sx={{ 
                      color: "rgba(255,255,255,0.5)", 
                      p: 3,
                      fontStyle: "italic"
                    }}
                  >
                    No friends to share with yet.
                  </Typography>
                )}
              </Box>
            </CardContent>
          </Card>
        </Box>
      )}
    </Card>
  )}

export default Post;