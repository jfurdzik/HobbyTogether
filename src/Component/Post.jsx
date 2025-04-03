import React, { useState, useEffect, useRef } from "react";
import "../App.css";
import CommentForm from "./CommentForm.jsx";
import helpIcon from "../assets/delete.png";
import commentIcon from "../assets/comment.svg";
import likeIcon from "../assets/thumbsup.png";
import defaultProfilePic from "../assets/default-picture.png";
import styles from "./styleguide.module.css";
import "../block_posts.css";

/* This will render a single post, with all of the options like comments, delete, tags, etc. 
  
    This component takes in a post, a type, and a loadPosts props
    post: the current post to load/display
    type: - postlist if the post itself is the main post (doesn't have a parentId)
          - commentlist if the post is a comment on another post/comment (has a parentId)
    loadPosts: a function passed into the component which is used to load the posts/comments 
              depending on if it is a comment or an original post
*/
const Post = ({ post, type, loadPosts }) => {
  const [showModal, setShowModal] = useState(false);
  const [showTags, setShowTags] = useState(post.reactions.length > 0);
  const [comments, setComments] = useState(parseInt(post._count.children));
  const [updateMessage, setUpdateMessage] = useState(""); // ✅ Confirmation Message
  const [isLoaded, setIsLoaded] = useState(false);
  const [postComments, setPostComments] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(post.content);
  const [isExpanded, setIsExpanded] = useState(false);

  //state and useEffect to check if post author blocked
  const [isAuthorBlocked, setIsAuthorBlocked] = useState(false);

  
  useEffect(() => {
    console.log("Checking blocked users for:", post.authorID);
    const blockedUsers = JSON.parse(localStorage.getItem("blockedUsers")) || []; //fetch list from localStorage
    if (blockedUsers.includes(post.authorID)) {
      setIsAuthorBlocked(true); //set author blocked state if post author is in fetched blocked list
      console.log(post.authorID, "is blocked, hiding post...")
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
      authorID: parseInt(sessionStorage.getItem("user")), // Get current user ID
      content: editedContent,
      attributes: post.attributes || {}, // Keep existing attributes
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

      // ✅ Ensure the element exists before accessing classList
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

      loadPosts(); // Refresh posts after update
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
      profilePic: author.attributes.picture || defaultProfilePic, // Provide a default image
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
    //find the appropriate reaction to delete - namely, the one from the current user
    let userReaction = -1;
    post.reactions.forEach((reaction) => {
      if (reaction.reactorID === parseInt(sessionStorage.getItem("user"))) {
        userReaction = reaction.id;
      }
    });

    // if there is one, delete it.
    if (userReaction >= 0) {
      //make the api call to post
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
      //make the api call to post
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

  // function used to update the classname of the comments on a post
  // if the showModal state is true, show the comments, otherwise hide the comments
  const showHideComments = () => {
    return showModal ? "comments show" : "comments hide";
  };

  // function used to update the classname of the tags on a post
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


  // Function used to delete a post given a postID in the parameter
  // if the post successfully is deleted, call lostPosts to reload the posts
  // to show all the posts without the deleted post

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
        loadPosts(); // Refresh the post list
      })
      .catch((error) => {
        alert("Error deleting post: " + error.message);
      });
  };
  
  // function used to load the comments of a post given the post id from the props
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

  // load the comments of the specific post clicked on
  // loadComments will run when showModal get turned to true when the user clicks on the comment icon
  useEffect(() => {
    if (showModal) {
      loadComments();
    }
  }, [showModal]);

  // Function to handle the display of comments and related functionality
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
                    post={comment} // pass in the comment as the post to recursively get all the comments (comments of a comment)
                    type="commentlist" // Indicate that this is a comment of a post
                    loadPosts={loadComments} // Function to reload comments for this post
                  />
                ))}
            </div>
          </div>
        </div>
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

  const handleClickBlock = () => {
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
  
  
  }

  // Render the main post body with author information, delete icon (if applicable),
  // post content, and the comment display section including tags, reactions, and comments.
  return (!isHidden && !isAuthorBlocked) && (
    <div key={post.id} className={[type, "postbody"].join(" ")}>
      <div className="deletePost">
        <img
          src={profilePic}
          alt="Profile"
          className="profile-pic" />
        <span className="post-author">{username}</span> <span className="post-date">({formattedDate})</span> {showDelete()} {showEdit()}
      </div>
      <br />
      {updateMessage && <p className="update-message success">{updateMessage}</p>}
      {isEditing ? (
        <div className="edit-mode">
          <textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            rows="3"
            className="edit-textarea" />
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
      <button className={styles.badButton} id="block-post" onClick={handleClickBlock}>Block Post</button>
    </div>
      );
}
export default Post;