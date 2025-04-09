import React, { useState, useEffect, useRef } from "react";
import "../App.css";
import CommentForm from "./CommentForm.jsx";
import helpIcon from "../assets/delete.png";
import commentIcon from "../assets/comment.svg";
import likeIcon from "../assets/thumbsup.png";
import defaultProfilePic from "../assets/default-picture.png";
import styles from "./styleguide.module.css";
import "../block_posts.css";
import { socket } from "../App"; 
import CloseIcon from '@mui/icons-material/Close';
import zIndex from "@mui/material/styles/zIndex.js";

const Post = ({ post, type, loadPosts }) => {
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
  
  // New state for share/block functionality
  const [shareModal, setShareModalVis] = useState(false);
  const [blockModal, setBlockModal] = useState(false);
  const [userToBlock, setUserToBlock] = useState("");
  const [userToBlockID, setUserToBlockID] = useState("");
  
  // User refs for friends
  const friends = useRef([]);
  
  // Get user ID and token
  const token = sessionStorage.getItem("token");
  const userID = sessionStorage.getItem("user");
  
  useEffect(() => {
    const blockedUsers = JSON.parse(localStorage.getItem("blockedUsers")) || [];
    if (blockedUsers.includes(post.authorID)) {
      setIsAuthorBlocked(true);
      console.log(post.authorID, "is blocked, hiding post...");
      console.log("blocked post id:", post.id);
    }
  }, []);
  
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

  // Function to edit a post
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
    return { username: "Unknown User", profilePic: "default-profile.png" };
  };

  // Function to show the edit button for the author
  const showEdit = () => {
    if (post.authorID === parseInt(sessionStorage.getItem("user"))) {
      return (
        <button className="edit-btn" onClick={() => setIsEditing(true)}>
          Edit
        </button>
      );
    }
    return null;
  };
  
  const tagPost = (tag, thisPostID) => {
    // Find the appropriate reaction to delete - namely, the one from the current user
    let userReaction = -1;
    post.reactions.forEach((reaction) => {
      if (reaction.reactorID === parseInt(sessionStorage.getItem("user"))) {
        userReaction = reaction.id;
      }
    });

    // If there is one, delete it.
    if (userReaction >= 0) {
      // Make the api call to post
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
      // Make the api call to post
      fetch(process.env.REACT_APP_API_PATH + "/post-reactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
        body: JSON.stringify({
          reactorID: sessionStorage.getItem("user"),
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

  // Function used to update the classname of the comments on a post
  const showHideComments = () => {
    return showModal ? "comments show" : "comments hide";
  };

  // Function used to update the classname of the tags on a post
  const showHideTags = () => {
    if (showTags) {
      if (post.reactions.length > 0) {
        for (let i = 0; i < post.reactions.length; i++) {
          if (post.reactions[i].reactorID === sessionStorage.getItem("user")) {
            return "tags show tag-active";
          }
        }
      }
      return "tags show";
    }
    return "tags hide";
  };

  // Function to delete a post
  const deletePost = (postID) => {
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
  };
  
  // Function to load the comments of a post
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

  // Load comments when showing the modal
  useEffect(() => {
    if (showModal) {
      loadComments();
    }
  }, [showModal]);
  
  // NEW function: Load friends for sharing
  const loadFriends = () => {
    if (!token || !userID) {
      console.error("No token or user ID found");
      return;
    }

    const apiUrl = `${process.env.REACT_APP_API_PATH}/connections?anyUserID=${userID}`;

    fetch(apiUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
    })
      .then((res) => {
        if (res.status === 401) {
          console.error("Unauthorized (401)");
          return;
        }
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.json();
      })
      .then((result) => {
        setIsLoaded(true);
        let connections = result[0];
        friends.current = [];
        
        for (let i = 0; i < connections.length; i++) {
          let myConnection = connections[i];
          if (myConnection.attributes.status !== "blocked") {
            if (!(friends.current.some(item => item.id === myConnection.id))) {
              if (myConnection.fromUserID.toString() === userID.toString()) {
                friends.current.push({
                  id: myConnection.id, 
                  toUserID: myConnection.toUserID, 
                  email: myConnection.toUser.email, 
                  username: myConnection.toUser.attributes.username
                });
              } else if (myConnection.toUserID.toString() === userID.toString()) {
                friends.current.push({
                  id: myConnection.id, 
                  toUserID: myConnection.fromUserID, 
                  email: myConnection.fromUser.email, 
                  username: myConnection.fromUser.attributes.username
                });
              }
            }
          }
        }
      })
      .catch((error) => {
        console.error("Error fetching friends list:", error);
      });
  };
  
  // NEW function: Handle sharing a post with a friend
  const handleShare = (toUserID, link) => {
    const payload = {
      fromUserID: parseInt(sessionStorage.getItem("user")),
      toUserID: toUserID,
      message: link,
    };

    // This requires importing the socket from App.js
    if (typeof socket !== 'undefined') {
      socket.emit("/chat/send", payload);
    } else {
      console.error("Socket not available for sharing");
    }
  };
  
  // NEW function: Handle blocking a user
  const handleBlock = (id) => {
    // This would need to be implemented with the connection functions
    // from the original code
    console.log("Block user with ID:", id);
    alert("Block functionality not fully implemented in Post component yet");
  };

  // Function to handle displaying comments and related functionality
  const commentDisplay = () => {
    return (
      <div className="comment-block">
        {/* Tag button */}
        <div className="tag-block">
          <button
            value="tag post"
            onClick={(e) => setShowTags((prev) => !prev)}
          >
            tag post
          </button>
        </div>
        <div name="tagDiv" className={showHideTags()}>
          <img
            src={likeIcon}
            className="comment-icon"
            onClick={(e) => tagPost("like", post.id)}
            alt="Like Post"
          />
        </div>
        {/* Display the number of reactions for a given post */}
        <p>({post.reactions.length})</p>
        {/* Comment indicator and icon */}
        <div className="comment-indicator">
          <div className="comment-indicator-text">{comments} Comments</div>
          <img
            src={commentIcon}
            className="comment-icon"
            onClick={(e) => {
              // Toggle the showModal state to show/hide comments
              setShowModal((prev) => !prev);
            }}
            alt="View Comments"
          />
        </div>
        {/* Display the comments and CommentForm component */}
        <div className={showHideComments()}>
          <CommentForm
            parent={post.id}
            loadPosts={loadPosts}
            loadComments={loadComments}
          />

          {/* Display existing comments using the same Post component recursively */}
          <div className="posts">
            <div>
              {/* Check if there are comments before mapping through them */}
              {postComments.length > 0 &&
                postComments.map((comment) => (
                  <Post
                    key={comment.id}
                    post={comment} // Pass in the comment as the post to recursively get all the comments
                    type="commentlist" // Indicate that this is a comment of a post
                    loadPosts={loadComments} // Function to reload comments for this post
                  />
                ))}
            </div>
          </div>
        </div>
        {/* NEW: Share button */}
        <button
          className="share-btn"
          onClick={() => {
            setShareModalVis(true);
            loadFriends();
          }}
        >
          Share
        </button>
      </div>
    );
  };

  // Function to display the delete icon if the user is the author of post
  const showDelete = () => {
    if (post.authorID === parseInt(sessionStorage.getItem("user"))) {
      return (
        <img
          src={helpIcon}
          className="sidenav-icon deleteIcon"
          alt="Delete Post"
          title="Delete Post"
          onClick={() => deletePost(post.id)}
        />
      );
    }
    return null;
  };

  const formattedDate = new Date(post.created).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const { username, profilePic } = getUserInfo(post.author);
  
  const [isHidden, setIsHidden] = useState(false);
  
  // Retrieve hidden posts from sessionStorage
  useEffect(() => {
    const hiddenPosts = JSON.parse(sessionStorage.getItem("hiddenPosts")) || {};
    if (hiddenPosts[sessionStorage.getItem("user")]?.includes(post.id)) {
      setIsHidden(true);
    }
  }, []);

  //when user clicks block button add to list and hide post
  const handleClickBlock = () => {
    console.log("blocking post with id", post.id);
    setIsHidden(true);

    // Get the current user ID
    const userId = sessionStorage.getItem("user");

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

    console.log("Hidden posts:", JSON.stringify(hiddenPosts[userId]));
  };

  //css for the grey overlay
  const greyedOutPostStyle = {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(229, 231, 235)",
    zIndex: 7, //less than 10 (community page header)
    pointerEvents: "none",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }

  //additional css for unblock button
  const unBlockButton = {
    zIndex: 15, //greater than 10 (comm)
    pointerEvents: "all"
  }

  //when user unblocks add to list
  const unblockHandler = () => {
    console.log("unblocking post with id", post.id);
    setIsHidden(false); //toggle isHidden to false

    // Get the current user ID
    const userId = sessionStorage.getItem("user");

    // Get the hidden posts for the current user or initialize an empty list
    const hiddenPosts = JSON.parse(sessionStorage.getItem("hiddenPosts")) || {};

    // If the user has hidden posts, remove this one
    if (hiddenPosts[userId]) {
      hiddenPosts[userId] = hiddenPosts[userId].filter(id => id !== post.id);
    }

    // Save back to sessionStorage and log updates
    sessionStorage.setItem("hiddenPosts", JSON.stringify(hiddenPosts));
    console.log("Updated hidden posts:", JSON.stringify(hiddenPosts[userId]));
  }

  // Render the post
  return (
    !isAuthorBlocked && (
    <div key={post.id} className={[type, "postbody"].join(" ")} style={{ position: "relative" }}>

    {/*conditionally render overlay for blocking posts */}
    {isHidden  && ( //if post only is blocked render the overlay + unblock button
      <div className="hiddenPostOverlay" style={greyedOutPostStyle}>
          <button className={styles.accentButton} style={unBlockButton} onClick={unblockHandler}>
            Unblock Post
          </button>
      </div>
    )}
  <div className="post-header">
    <div className="profile-pic-container">
      <img
        src={profilePic}
        alt="Profile"
        className="profile-pic" 
      />
    </div>
    <div className="post-meta">
      {parseInt(sessionStorage.getItem("user")) !== post.authorID ? (
        <span 
          className="post-author" 
          onClick={() => {
            setUserToBlockID(post.authorID);
            setBlockModal(true); 
            setUserToBlock(username);
          }}
        >
          {username}
        </span>
      ) : (
        <span className="post-author">{username}</span>
      )}
      <span className="post-date">({formattedDate})</span>
      {showDelete()} {showEdit()}
    </div>
  </div>
      <br />
      {updateMessage && <p className="update-message success">{updateMessage}</p>}
      {isEditing ? (
        <div className="edit-mode">
          <textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            rows="3"
            className="edit-textarea" 
          />
          <button
            onClick={editPost}
            className="save-btn"
            disabled={editedContent === post.content} // Disable if no changes
          >
            Save
          </button>

          <button onClick={() => setIsEditing(false)} className="cancel-btn">Cancel</button>
        </div>
      ) : (
        <div>
          {/* NEW: Display post image if it exists */}
          {post.attributes && post.attributes.image && (
            <div className="post-image-container">
              <img src={post.attributes.image} alt="Post content" className="post-image" />
            </div>
          )}
          <p>{getTruncatedContent()}</p>
          {isLongContent && (
            <button 
              className="expand-collapse-btn"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? "Show less" : "Show more"}
            </button>
          )}
        </div>
      )}
      {commentDisplay()}

      <button className={styles.badButton} id="block-post" onClick={handleClickBlock}>
        Block Post
      </button>
      
      {/* NEW: Share modal */}
      {shareModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-button" onClick={() => setShareModalVis(false)}>
              ×
            </button>
            <h2>Share with Friends</h2>
            <div className="friends-list">
              {friends.current.map((friend, index) => (
                <div 
                  key={friend.id}
                  className="friend-item"
                  onClick={() => handleShare(friend.toUserID, window.location.href)}
                >
                  {friend.username || friend.email}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      
      {/* NEW: Block user modal */}
      {blockModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.blockModalContent}>
            <div className={styles.modalHeader}>
              <h3>Block User</h3>
              <button 
                className={styles.closeButton}
                onClick={() => setBlockModal(false)}
              >
                <CloseIcon fontSize="small" />
              </button>
            </div>
            
            <div className={styles.modalBody}>
              <p>Are you sure you want to block {userToBlock}?</p>
              <p className={styles.modalSubtext}>
                You won't see their posts and they won't be able to message you.
              </p>
            </div>
            
            <div className={styles.modalActions}>
              <button 
                className={styles.cancelButton}
                onClick={() => setBlockModal(false)}
              >
                Cancel
              </button>
              <button 
                className={styles.blockButton}
                onClick={() => {
                  handleBlock(userToBlockID);
                  setBlockModal(false);
                }}
              >
                Block User
              </button>
            </div>
          </div>
        </div>
      )}
    
    </div> 
  )
  );
};

export default Post;