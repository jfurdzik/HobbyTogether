import React, { useState, useEffect } from "react";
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
      .then(loadPosts)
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
      .then(loadPosts)
      .catch(error => alert("Error! " + error));
  };

  const loadComments = () => {
    const token = sessionStorage.getItem("token");
    if (!token) return;

    fetch(`${process.env.REACT_APP_API_PATH}/posts?parentID=${post.id}`, {
      method: "GET",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(result => {
        setPostComments(result[0] || []);
        setComments((result[0] || []).length);
      })
      .catch(() => console.error("Error loading posts"));
  };

  const getUsername = (author) => author?.attributes?.username || "";
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);

  // load the comments of the specific post clicked on
  // loadComments will run when showModal get turned to true when the user clicks on the comment icon
  useEffect(() => {
    loadComments();
  }, [showModal]);

  // Function to handle the display of comments and related functionality
  const commentDisplay = () => {
    return (
      <div className="comment-block" >
        {/* Tag button */}
        <div className="tag-block" >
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
        <div className="comment-indicator" >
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
          <div className="commentsNew" style={{backgroundColor: '#a6a6a6'}}>
            <div>
              {/* Check if there are comments before mapping through them */}
              {postComments.length > 0 &&
                postComments.map((comment) => (
                  <Comment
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

    <div key={post.id} className={[type, "postbody"].join(" ")}>
      <div className="deletePost">
        {getUsername(post.author) }({post.created}){showDelete()}
      </div>
    </>
  );
};

export default Post;
