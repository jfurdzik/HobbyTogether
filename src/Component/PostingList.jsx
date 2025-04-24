import React from "react";
import Post from "./Post.jsx";
import guidestyles from "./styleguide.module.css";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Grow from "@mui/material/Grow";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PlaylistAddCheckIcon from "@mui/icons-material/PlaylistAddCheck";

const PostingList = ({
    connections,
    refresh, 
    posts, 
    error, 
    isLoaded, 
    type, 
    loadPosts,
    onBlock, // Prop to handle blocking
    onShare, // Prop to handle sharing
    onDelete, // Prop to handle deletion
    path
}) => {
  // Check if user is logged in
  const isLoggedIn = !!sessionStorage.getItem("token");
  console.log("Path: ", path);
  
  if (!isLoggedIn) {
    return (
      <Paper 
        elevation={3}
        style={{ 
          padding: "24px", 
          textAlign: "center",
          borderRadius: "16px",
          backgroundColor: "#323454",
          maxWidth: "650px",
          width: "100%",
          margin: "16px auto"
        }}
      >
        <PersonOutlineIcon 
          style={{ 
            fontSize: 48, 
            color: "#bb86fc", 
            marginBottom: "16px" 
          }} 
        />
        <Typography 
          variant="h6" 
          gutterBottom
          style={{ color: "#e0e0e0" }}
        >
          Please Log In
        </Typography>
        <Typography 
          variant="body2"
          style={{ 
            color: "#aaa", 
            marginBottom: "16px" 
          }}
        >
          Sign in to view and interact with posts from the community
        </Typography>
        <Button 
          variant="contained" 
          href="/login"
          style={{ 
            background: "#bb86fc",
            color: "#000",
            borderRadius: "24px",
            padding: "8px 24px",
            fontWeight: "500"
          }}
        >
          Sign In Now
        </Button>
      </Paper>
    );
  } else if (error) {
    return (
      <Paper 
        elevation={3}
        style={{ 
          padding: "24px", 
          textAlign: "center",
          borderRadius: "16px",
          backgroundColor: "#323454",
          maxWidth: "650px",
          width: "100%",
          margin: "16px auto"
        }}
      >
        <Typography 
          variant="h6" 
          gutterBottom
          style={{ color: "#cf6679" }}
        >
          Error
        </Typography>
        <Typography 
          variant="body1"
          style={{ color: "#e0e0e0" }}
        >
          {error.message}
        </Typography>
        <Button 
          variant="outlined" 
          onClick={() => window.location.reload()}
          style={{ 
            color: "#03dac6",
            borderColor: "#03dac6",
            marginTop: "16px",
            borderRadius: "24px"
          }}
        >
          Retry
        </Button>
      </Paper>
    );
  } else if (!isLoaded) {
    return (
      <Box 
        style={{ 
          display: "flex", 
          justifyContent: "center", 
          alignItems: "center",
          padding: "48px",
          flexDirection: "column"
        }}
      >
        <CircularProgress 
          style={{ color: "#bb86fc", marginBottom: "16px" }}
        />
        <Typography 
          variant="body1"
          style={{ color: "#e0e0e0" }}
        >
          Loading posts...
        </Typography>
      </Box>
    );
  } else if (posts.length > 0) {
    // Filter the posts as in your original code
    const currentUserID = parseInt(sessionStorage.getItem("user"));
    
    // Filter Posts
    const filteredPosts = posts.filter(post => {
      const isPrivate = post.attributes?.isPrivate;
      const authorID = post.authorID;
      const isAuthor = authorID === currentUserID;

      const isFriend = connections?.some(conn =>
        (conn.fromUserID === currentUserID && conn.toUserID === authorID) ||
        (conn.toUserID === currentUserID && conn.fromUserID === authorID)
      );

      return !isPrivate || isFriend || isAuthor;
    });

// Sort pinned posts to top using localStorage
const pinnedIds = JSON.parse(localStorage.getItem("pinnedPostIds") || "[]");

const sortedPosts = [...filteredPosts].sort((a, b) => {
  const aPinned = pinnedIds.includes(a.id);
  const bPinned = pinnedIds.includes(b.id);

  if (aPinned && !bPinned) return -1;
  if (!aPinned && bPinned) return 1;
  return new Date(b.created) - new Date(a.created); // newest posts after pinned
});


    
    // Check if we have posts after filtering
    if (filteredPosts.length === 0) {
      return (
        <Paper 
          elevation={3}
          style={{ 
            padding: "24px", 
            textAlign: "center",
            borderRadius: "16px",
            backgroundColor: "#323454",
            maxWidth: "650px",
            width: "100%",
            margin: "16px auto"
          }}
        >
          <PlaylistAddCheckIcon 
            style={{ 
              fontSize: 48, 
              color: "#bb86fc", 
              marginBottom: "16px" 
            }} 
          />
          <Typography 
            variant="h6" 
            gutterBottom
            style={{ color: "#e0e0e0" }}
          >
            No Posts to Display
          </Typography>
          <Typography 
            variant="body2"
            style={{ color: "#aaa" }}
          >
            There are no posts available in this community that match your visibility settings.
          </Typography>
        </Paper>
      );
    }
    
    // Render the filtered posts
    return (
      <Box className="posts" style={{ 
        width: "100%", 
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch" // Change from center to stretch
      }}>
        {sortedPosts.map((post, index) => (

       // {filteredPosts.map((post, index) => (
          <Grow
            key={post.id}
            in={true}
            style={{ transformOrigin: '0 0 0' }}
            timeout={300 + (index * 100)}
          >
            <div>
              <Post
                connections={connections}
                post={post} 
                type={type} 
                loadPosts={loadPosts}
                onBlock={onBlock}
                onShare={onShare}
                onDelete={onDelete}
              />
            </div>
          </Grow>
        ))}
      </Box>
    );
  } else {
    return (
      <Paper 
        elevation={3}
        style={{ 
          padding: "24px", 
          textAlign: "center",
          borderRadius: "16px",
          backgroundColor: "#323454",
          maxWidth: "650px",
          width: "100%",
          margin: "16px auto" 
        }}
      >
        <PlaylistAddCheckIcon 
          style={{ 
            fontSize: 48, 
            color: "#bb86fc", 
            marginBottom: "16px" 
          }} 
        />
        <Typography 
          variant="h6" 
          gutterBottom
          style={{ color: "#e0e0e0" }}
        >
          No Posts Found
        </Typography>

          {!(path === "/updates") && (
        <Typography 
          variant="body2"
          style={{ color: "#aaa" }}
        >
          Be the first to post in this community!
        </Typography>
          )}
          {(path === "/updates") && (
              <Typography
                  variant="body2"
                  style={{ color: "#aaa" }}
              >
                  Join a community!
              </Typography>
          )}
      </Paper>
    );
  }
};

export default PostingList;