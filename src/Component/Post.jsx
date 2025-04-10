import React, { useState, useEffect, useRef } from "react";
import "../App.css";
import CommentForm from "./CommentForm.jsx";
import helpIcon from "../assets/delete.png";
import commentIcon from "../assets/comment.svg";
import likeIcon from "../assets/thumbsup.png";
import defaultProfilePic from "../assets/default-picture.png";
import styles from "../pages/community_page/community.module.css";
import "../block_posts.css";
import { socket } from "../App"; 
import CloseIcon from '@mui/icons-material/Close';
import zIndex from "@mui/material/styles/zIndex.js";
import {Box, Fade} from "@mui/material";

const Post = ({ post, type, loadPosts, connections}) => {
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
  const [blockedUsers, setBlockedUsers] = useState(
    JSON.parse(localStorage.getItem("blockedUsers")) || []
  );
  
  // User refs for friends
  const friends = useRef([]);
  
  // Get user ID and token
  const token = sessionStorage.getItem("token");
  const userID = sessionStorage.getItem("user");
  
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
        username: author.attributes?.username || "Unknown User",
        profilePic: author.attributes.picture || defaultProfilePic,
      };
    }
    return { username: "Unknown User", profilePic: "default-profile.png" };
  };

  // Function to show the edit button for the author
  const showEdit = () => {
    const currentUserID = sessionStorage.getItem("user");
    if (!currentUserID) return null;
    
    if (post.authorID.toString() === currentUserID.toString()) {
      return (
        <button className="edit-btn" onClick={() => setIsEditing(true)}>
          Edit
        </button>
      );
    }
    return null;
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

  // Function used to update the classname of the comments on a post
  const showHideComments = () => {
    return showModal ? "comments show" : "comments hide";
  };

  // Function used to update the classname of the tags on a post
  const showHideTags = () => {
    if (showTags) {
      if (post.reactions.length > 0) {
        for (let i = 0; i < post.reactions.length; i++) {
          if (post.reactions[i].reactorID.toString() === sessionStorage.getItem("user").toString()) {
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
    const currentUserID = sessionStorage.getItem("user");
    if (!currentUserID) return;
    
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
  
  // Function to load friends for sharing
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
        friends.current = [];
        
        for (let i = 0; i < connections.length; i++) {
          let myConnection = connections[i];
          let fromUser = myConnection.fromUserID.toString();
          let toUser = myConnection.toUserID.toString();
          if(!(fromUser === userID)){
            friends.current.push(myConnection.fromUser);
          }
          else{
            friends.current.push(myConnection.toUser)
          }
        }
      })
      .catch((error) => {
        console.error("Error fetching friends list:", error);
      });
  };

  const [errorMessage, setErrorMessage] = useState(false);

  const showPopup = () => {
    setErrorMessage(() => true);
    setTimeout(() => setErrorMessage(() => false), 3000); // Hide after 3 seconds
  };
  
  // Function to handle sharing a post with a friend
  const handleShare = (toUserID, link) => {
    const currentUserID = sessionStorage.getItem("user");
    if (!currentUserID) return;
    
    const payload = {
      fromUserID: parseInt(currentUserID),
      toUserID: parseInt(toUserID),
      message: link,
    };

    if (typeof socket !== 'undefined') {
      //console.log(payload)
      showPopup();
      socket.emit("/chat/send", payload);
    } else {
      console.error("Socket not available for sharing");
    }
  };

  
  // Function to handle blocking a user
  const handleBlock = async (id) => {
    //console.log(id);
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


  // Function to update connection status
  const updateConnection = (id, status) => {
    console.log(`Updating Connection ID: ${id}, Status: ${status}`);

    if (!window.confirm("Are you sure you want to block this user?")) {
      return;
    }

    fetch(process.env.REACT_APP_API_PATH + "/connections/" + id, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({
        attributes: { 
          status: status, 
          type: "friend", 
          blocking: userToBlock 
        },
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        //console.log("PATCH response:", data);
        
        // Update blocked users list in localStorage
        let updatedBlockedUsers = [...blockedUsers];
        const toUserId = data.toUser?.id;
        
        if (status === "blocked") {
          if (!updatedBlockedUsers.includes(toUserId)) {
            updatedBlockedUsers.push(toUserId);
          }
        }
        
        localStorage.setItem("blockedUsers", JSON.stringify(updatedBlockedUsers));
        setBlockedUsers(updatedBlockedUsers);
        alert("User blocked successfully!");
        loadPosts(); // Refresh posts to hide the blocked user's content
      })
      .catch(() => alert("Error blocking user!"));
  };

  const renderBlockButton = () => {
    const currentUserID = sessionStorage.getItem("user");
    if (!currentUserID) return null;
    
    if (currentUserID.toString() !== post.authorID.toString()) {
      //console.log("style", styles.badbutton);
      return (
        <button 
          className={styles.badButton} 
          id="block-post" 
          onClick={handleClickBlock}
        >
          Block Post
        </button>
      );
    }
    return null;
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
              {postComments.length > 0 &&
                postComments.map((comment) => (
                  <Post
                    key={comment.id}
                    post={comment}
                    type="commentlist"
                    loadPosts={loadComments}
                  />
                ))}
            </div>
          </div>
        </div>
        {/* Share button */}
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
    const currentUserID = sessionStorage.getItem("user");
    if (!currentUserID) return null;
    
    if (post.authorID.toString() === currentUserID.toString()) {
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
    const currentUserID = sessionStorage.getItem("user");
    if (currentUserID && hiddenPosts[currentUserID]?.includes(post.id)) {
      setIsHidden(true);
    }
  }, []);

  //when user clicks block button add to list and hide post
  const handleClickBlock = () => {
    console.log("blocking post with id", post.id);
    setIsHidden(true);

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
          {sessionStorage.getItem("user") && 
           sessionStorage.getItem("user").toString() !== post.authorID.toString() ? (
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
            disabled={editedContent === post.content}
          >
            Save
          </button>

          <button onClick={() => setIsEditing(false)} className="cancel-btn">Cancel</button>
        </div>
      ) : (
        <div>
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

      {renderBlockButton()}
      
      {/* Share modal */}
      {shareModal && (
        <Box sx = {{backgroundColor: "white", width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", borderRadius:"10px", margin: "10px"}}>
            <button className="close-button" style = {{width: "50px", marginTop: "20px"}} onClick={() => setShareModalVis(false)}>
              ×
            </button>

            <h2 style = {{color : "black"}}>Share with Friends</h2>
            <div className="friends-list">
              <div className={styles.menuContainer}>
                {friends.current.map((friend, index) => (
                    <button
                        key={friend.attributes.username}
                        className="friend-item"
                        onClick={() => handleShare(friend.id, window.location.href)}
                    >
                      {friend.attributes.username || friend.email}
                    </button>
                ))}
              </div>
            </div>
          <Fade in={errorMessage} timeout={500}>
            <Box sx={{
              backgroundColor: "#0a8616",
              fontSize: "2vmin",
              display: "inline-block",
              padding: "1vmin",
              paddingTop: "0.5vmin",
              paddingBottom: "0.5vmin",
              borderRadius: "10px",
              marginTop: "2vh",
              position: "relative",
              fontFamily: "Fira Code, serif",
              transition: "ease-in-out",
              boxShadow: "2px 2px 2px dimgrey",
              width: "20%",
              textAlign: "center"
            }}>
              <p style={{color: "white"}}>Sent!</p>
            </Box>
          </Fade>
        </Box>
      )}
      
      {/* Block user modal */}
      {blockModal && (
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

            <div style = {{fontSize: "2vw", margin: "20px"}}>Are you sure you want to block {username}?</div>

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
      )}

    </div>
      ))}
    


export default Post;