import React from "react";
import Post from "./Post.jsx";
import guidestyles from "./styleguide.module.css";

const PostingList = ({
    connections,
  refresh, 
  posts, 
  error, 
  isLoaded, 
  type, 
  loadPosts,
  onBlock, // Add this prop to handle blocking
  onShare, // Add this prop to handle sharing
  onDelete // Add this prop to handle deletion
}) => {
  //console.log(connections);
  if (!sessionStorage.getItem("token")) {
    return <div>Please Log In...</div>;
  } else if (error) {
    return <div>Error: {error.message}</div>;
  } else if (!isLoaded) {
    return <div>Loading...</div>;
  } else if (posts.length > 0) {
    const currentUserID = parseInt(sessionStorage.getItem("user"));
    //console.log("current user: ", currentUserID);
    return (
      <div className="posts">
        {posts.map((post) => {
          const isPrivate = post.attributes?.isPrivate;
          const authorID = post.authorID;
          const isAuthor = authorID === currentUserID;

          const isFriend = connections?.some(conn =>
            (conn.fromUserID === currentUserID && conn.toUserID === authorID) ||
            (conn.toUserID === currentUserID && conn.fromUserID === authorID)
          );

          if (!isPrivate || isFriend || isAuthor) {
          return (
            <Post
                connections={connections}
              key={post.id} 
              post={post} 
              type={type} 
              loadPosts={loadPosts}
              onBlock={onBlock} // Pass through to Post component
              onShare={onShare} // Pass through to Post component
              onDelete={onDelete} // Pass through to Post component
            />)}
          else {
            console.log("private post ", post.id,"blocked")
            return null; //dont render if not private and not a friend
          }
      })}
      </div>
    );
  } else {
    return <div>No Posts Found</div>;
  }
};

export default PostingList;