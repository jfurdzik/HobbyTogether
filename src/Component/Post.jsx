import React, { useState, useEffect, useRef } from "react";
import "../App.css";
import CommentForm from "./CommentForm.jsx";
import helpIcon from "../assets/delete.png";
import commentIcon from "../assets/comment.svg";
import likeIcon from "../assets/thumbsup.png";
import Comment from "../Component/Comment";

const Post = ({ post, type, loadPosts }) => {
  const [showModal, setShowModal] = useState(false);
  const [showTags, setShowTags] = useState(post.reactions.length > 0);
  const [comments, setComments] = useState(parseInt(post._count.children));
  const [postComments, setPostComments] = useState([]);
  const [message, setMessage] = useState("");
  const loadingCommentsRef = useRef(false);

  const tagPost = (tag, postID) => {
    const userID = parseInt(sessionStorage.getItem("user"));
    const userReaction = post.reactions.find(reaction => reaction.reactorID === userID);

    const requestOptions = {
      method: userReaction ? "DELETE" : "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
      body: userReaction
        ? null
        : JSON.stringify({ reactorID: userID, postID, name: "like" }),
    };

    fetch(`${process.env.REACT_APP_API_PATH}/post-reactions/${userReaction ? userReaction.id : ""}`, requestOptions)
      .then(() => {
        console.log("Reaction updated successfully");
        if (typeof loadPosts === 'function') {
          loadPosts();
        }
      })
      .catch(error => alert("Error! " + error));
  };

  const deletePost = (postID) => {
    fetch(`${process.env.REACT_APP_API_PATH}/posts/${postID}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    })
      .then(() => {
        console.log("Post deleted successfully");
        if (typeof loadPosts === 'function') {
          loadPosts();
        }
      })
      .catch(error => alert("Error! " + error));
  };

  const loadComments = () => {
    if (loadingCommentsRef.current) {
      console.log("Already loading comments, skipping duplicate request");
      return;
    }

    const token = sessionStorage.getItem("token");
    if (!token) return;

    loadingCommentsRef.current = true;
    console.log(`Loading comments for post ${post.id}`);

    fetch(`${process.env.REACT_APP_API_PATH}/posts?parentID=${post.id}`, {
      method: "GET",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(result => {
        setPostComments(result[0] || []);
        setComments((result[0] || []).length);
        console.log(`Loaded ${(result[0] || []).length} comments for post ${post.id}`);
      })
      .catch((error) => {
        console.error("Error loading comments:", error);
      })
      .finally(() => {
        loadingCommentsRef.current = false;
      });
  };

  const getUsername = (author) => author?.attributes?.username || "";

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  useEffect(() => {
    if (showModal) {
      loadComments();
    }
  }, [showModal]);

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

  if (!post.content.trim() && !post.imageURL) {
    return message ? <p className="temporary-message">{message}</p> : null;
  }

  return (
    <>
      {message && <p className="temporary-message">{message}</p>}
      <div key={post.id} className={`postbody ${type}`}>
        <div className="post-header">
          <span className="post-author">{getUsername(post.author)}</span>
          <span className="post-date">({formatDate(post.created)})</span>
          {post.authorID === parseInt(sessionStorage.getItem("user")) && (
            <img
              src={helpIcon}
              className="delete-icon"
              alt="Delete Post"
              title="Delete Post"
              onClick={() => deletePost(post.id)}
            />
          )}
        </div>
        <div className="post-content">{post.content}</div>
        {post.imageURL && (
          <div className="post-image-container">
            <img src={post.imageURL} alt="Post Attachment" className="post-image" />
          </div>
        )}
        
        <div className="post-actions">
          <button className="tag-btn" onClick={() => setShowTags(!showTags)}>Like Post</button>
          {showTags && (
            <div className="tags-container">
              <img
                src={likeIcon}
                className="reaction-icon"
                onClick={() => tagPost("like", post.id)}
                alt="Like Post"
              />
              <span className="reaction-count">({post.reactions.length})</span>
            </div>
          )}

          <div className="comment-section">
            <span className="comment-count">{comments} Comments</span>
            <img
              src={commentIcon}
              className="comment-icon"
              onClick={() => setShowModal(!showModal)}
              alt="View Comments"
            />
          </div>
        </div>
        
        {showModal && (
          <div className="comments-container">
            <CommentForm parent={post.id} loadPosts={loadPosts} loadComments={loadComments} />
            {postComments.length > 0 && postComments.map(comment => (
              <Post key={comment.id} post={comment} type="commentlist" loadPosts={loadComments} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Post;