import React, { useState } from "react";
import styles from "./comment.css";
import guidestyles from "./styleguide.module.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import SendIcon from "@mui/icons-material/Send";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Avatar from "@mui/material/Avatar";
import CircularProgress from "@mui/material/CircularProgress";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import defaultProfilePic from "./images/defaultProfile.jpg";

// CommentForm is a functional component that takes parent, loadPosts, and loadComments as props
const CommentForm = ({
  parent, // ID of the parent post to which the comment belongs
  loadPosts, // Function to reload posts
  loadComments, // Function to reload comments
}) => {
  // useState to manage the post text
  const [postText, setPostText] = useState("");
  // useState to manage the status message after posting
  const [postMessage, setPostMessage] = useState("");
  // Additional states for better UX
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  
  // Get user info
  const userID = sessionStorage.getItem("user");
  const token = sessionStorage.getItem("token");
  const isLoggedIn = !!token && !!userID;

  // Function to handle form submission by making a POST request
  // to the server to add the comment to a post with a given parentID
  const submitHandler = (event) => {
    // Keep the form from actually submitting
    event.preventDefault();
    
    if (!isLoggedIn) {
      setSnackbarMessage("Please sign in to comment");
      setSnackbarSeverity("warning");
      setSnackbarOpen(true);
      return;
    }
    
    if (!postText.trim()) {
      setSnackbarMessage("Comment cannot be empty");
      setSnackbarSeverity("warning");
      setSnackbarOpen(true);
      return;
    }
    
    setIsSubmitting(true);

    // submit the comment as a post, with the parentID being the parent that is passed
    // in through props in Post.jsx
    fetch(process.env.REACT_APP_API_PATH + "/posts", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({
        authorID: userID,
        content: postText,
        parentID: parent,
        thumbnailURL: "",
        type: "post",
      }),
    })
      .then((res) => res.json())
      .then(
        (result) => {
          setPostMessage(result.Status);
          loadPosts();
          loadComments();
          setPostText("");
          setSnackbarMessage("Comment added successfully");
          setSnackbarSeverity("success");
          setSnackbarOpen(true);
          setIsSubmitting(false);
        },
        (error) => {
          setSnackbarMessage("Error adding comment");
          setSnackbarSeverity("error");
          setSnackbarOpen(true);
          setIsSubmitting(false);
        }
      );
  };
  
  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Paper 
      elevation={0} 
      style={{ 
        backgroundColor: "rgba(237, 231, 231, 0.05)", 
        borderRadius: "12px", 
        padding: "16px",
        marginBottom: "16px",
      }}
    >
      <Typography 
        variant="subtitle1" 
        style={{ 
          fontWeight: "500", 
          marginBottom: "12px",
          color: "#e0e0e0" 
        }}
      >
        Comments
      </Typography>
      
      <Box 
        component="form" 
        onSubmit={submitHandler}
        style={{ 
          display: "flex",
          flexDirection: "column",
          gap: "12px"
        }}
      >
        <Box style={{ 
          display: "flex", 
          gap: "12px",
          alignItems: "flex-start"

        }}>
          <Avatar 
            src={isLoggedIn ? null : defaultProfilePic} 
            alt="Your Profile"
            style={{ 
              width: 36, 
              height: 36,
              opacity: isLoggedIn ? 1 : 0.5
            }}
          />
          
          <TextField
            fullWidth
            multiline
            rows={2}
            placeholder={isLoggedIn ? "Write a comment..." : "Sign in to comment"}
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            disabled={!isLoggedIn || isSubmitting}
            variant="outlined"
            InputProps={{
              style: {
                color: "#e0e0e0",
                backgroundColor: "rgba(255,255,255,0.05)",
                borderRadius: "12px",
                  padding: "10px"
              }
            }}
          />
        </Box>
        
        <Box style={{ 
          display: "flex", 
          justifyContent: "flex-end" 
        }}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={!isLoggedIn || isSubmitting || !postText.trim()}
            endIcon={isSubmitting ? <CircularProgress size={16} /> : <SendIcon />}
            style={{ 
              borderRadius: "24px",
              background: "#bb86fc",
              textTransform: "none",
              padding: "8px 16px"
            }}
          >
            {isSubmitting ? "Posting..." : "Comment"}
          </Button>
        </Box>
      </Box>
      
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbarSeverity} 
          variant="filled"
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default CommentForm;