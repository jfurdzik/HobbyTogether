import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import styles from "../pages/community_page/community.module.css";
import DeleteButton from "./DeleteButton";
import DeleteCancel from "./DeleteCancel";
import DeleteConfirm from "./DeleteConfirm";
import guidestyles from "./styleguide.module.css";



export const TopicPage = () => {
  const { topicName } = useParams();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [newPostContent, setNewPostContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState({});  // Store user data for displaying names
  const [postToDelete, setPostToDelete] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Format topic name for display
  const formattedTopicName = topicName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
    
  // Navigate to login page
  const redirectToLogin = () => {
    navigate("/login");
  };

  // No manual token setting - we'll use the token set by LoginForm

  // Helper function to get username from user data
  const getUsername = (user) => {
    if (!user) return "Unknown User";
    
    // First try to get username from attributes
    if (user.attributes && user.attributes.username) {
      return user.attributes.username;
    }
    
    // Fall back to other user identifiers if username isn't available
    return user.username || user.email || `User ${user.id}`;
  };
  
  // Function to handle post deletion
  const handleDeletePost = (postId) => {
    setPostToDelete(postId);
    setShowDeleteConfirm(true);
  };
  
  // Function to confirm post deletion
  const confirmDeletePost = async () => {
    if (!postToDelete) return;
    
    try {
      setLoading(true);
      const token = sessionStorage.getItem("token");
      
      const apiUrl = `https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts/${postToDelete}`;
      const response = await fetch(apiUrl, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        }
      });
      
      if (response.ok) {
        // Remove the deleted post from state
        setPosts(posts.filter(post => post.id !== postToDelete));
        console.log(`Post ${postToDelete} deleted successfully`);
      } else {
        console.error(`Failed to delete post ${postToDelete}:`, response.status);
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    } finally {
      setLoading(false);
      setShowDeleteConfirm(false);
      setPostToDelete(null);
    }
  };
  
  // Function to cancel post deletion
  const cancelDeletePost = () => {
    setShowDeleteConfirm(false);
    setPostToDelete(null);
  };

  // Fetch posts for this topic
  useEffect(() => {
    fetchPosts();
  }, [topicName]);

  // Fetch user data for posts
  useEffect(() => {
    if (posts.length > 0) {
      fetchUsers();
    }
  }, [posts]);

  // Function to fetch user data for all post authors
  const fetchUsers = async () => {
    try {
      const token = sessionStorage.getItem("token");
      if (!token) return;
      
      // Get unique author IDs from posts
      const authorIds = [...new Set(posts.map(post => post.authorID))];
      console.log("Unique author IDs:", authorIds);
      
      // Fetch user data for each author
      for (const authorId of authorIds) {
        // Skip if we already have this user's data or if authorId is invalid
        if (users[authorId] || !authorId) continue;
        
        const apiUrl = `https://webdev.cse.buffalo.edu/hci/api/api/altf4/users/${authorId}`;
        console.log("Fetching user data from:", apiUrl);
        
        const response = await fetch(apiUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
          }
        });
        
        if (response.ok) {
          const userData = await response.json();
          console.log(`Raw user data for ID ${authorId}:`, userData);
          
          // Store the user data in our state
          setUsers(prevUsers => ({
            ...prevUsers,
            [authorId]: userData
          }));
        } else {
          console.error(`Failed to fetch user ${authorId}:`, response.status);
        }
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const fetchPosts = async () => {
    try {
      setLoading(true);
      
      // Check if we have a token, as we might need this for authorization
      const token = sessionStorage.getItem("token");
      
      // Fetch all posts and filter by topic on client side
      const apiUrl = `https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts`;
      
      console.log('Fetching posts from:', apiUrl);
      
      // Make the request without authentication headers if no token is available
      const headers = token ? 
        {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        } : 
        {
          "Content-Type": "application/json"
        };
      
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: headers
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('Raw API response:', data);
        
        // Additional debugging to see all posts and their authors
        console.log('All retrieved posts:', data.flat ? data.flat() : data);
        
        // Check if posts have authorID field
        const samplePosts = Array.isArray(data) && data.length > 0 ? (Array.isArray(data[0]) ? data[0].slice(0, 3) : data.slice(0, 3)) : [];
        console.log('Sample posts with author info:', samplePosts.map(post => ({
          id: post.id,
          authorID: post.authorID, 
          content: post.content?.substring(0, 20) + '...',
          attributes: post.attributes
        })));
        
        // Detailed logging to understand the structure
        if (Array.isArray(data)) {
          console.log('Response is an array with length:', data.length);
          
          if (data.length >= 1) {
            console.log('First element type:', typeof data[0]);
            console.log('First element:', data[0]);
            
            if (Array.isArray(data[0])) {
              console.log('First element is an array with length:', data[0].length);
              
              // Look for posts related to this topic
              const topicPosts = data[0].filter(post => {
                console.log('Checking post attributes:', post.attributes);
                return post.attributes && 
                      post.attributes.topic && 
                      post.attributes.topic.toLowerCase() === topicName.toLowerCase();
                // The filter logic is correct - showing all posts with matching topic attribute
              });
              
              console.log(`Found ${topicPosts.length} posts for topic "${topicName}":`, topicPosts);
              setPosts(topicPosts);
            } else {
              console.log('First element is not an array, using whole data array');
              // Filter for topic-related posts in the main array
              const topicPosts = data.filter(post => 
                post.attributes && 
                post.attributes.topic && 
                post.attributes.topic.toLowerCase() === topicName.toLowerCase()
              );
              console.log(`Found ${topicPosts.length} posts for topic "${topicName}":`, topicPosts);
              setPosts(topicPosts);
            }
          } else {
            console.log('Empty array received');
            setPosts([]);
          }
        } else {
          console.log('Response is not an array, type:', typeof data);
          setPosts([]); // Default to empty array if unexpected format
        }
      } else {
        console.error('Failed to fetch posts:', response.status, response.statusText);
        const errorBody = await response.text();
        console.error('Error response:', errorBody);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const createPost = async () => {
    if (!newPostContent.trim()) return;

    // Check if user is logged in
    const token = sessionStorage.getItem("token");
    const userID = sessionStorage.getItem("user");
    
    if (!token || !userID) {
      alert("Please sign in to create a post.");
      return;
    }

    try {
      setLoading(true);
      
      const apiUrl = "https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts";
      // Changed localStorage to sessionStorage to match LoginForm
      const token = sessionStorage.getItem("token");
      // Changed userID to user to match LoginForm
      const userID = parseInt(sessionStorage.getItem("user"));
      
      // Create post data with topic in attributes
      const postData = {
        authorID: userID,
        content: newPostContent,
        attributes: {
          topic: topicName
        }
      };
      
      console.log('Submitting new post:', postData);
      
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
        body: JSON.stringify(postData)
      });
      
      console.log('Post response status:', response.status);
      
      if (response.ok) {
        const responseData = await response.json();
        console.log('Post created successfully, API response:', responseData);
        
        // Clear the input field
        setNewPostContent("");
        
        // Create a locally formatted post object
        const newPost = {
          id: responseData.id,
          authorID: userID,
          content: newPostContent,
          created: new Date().toISOString(),
          attributes: {
            topic: topicName
          }
        };
        
        console.log('Adding new post to local state:', newPost);
        
        // Add the new post to the local state immediately
        setPosts(prevPosts => [newPost, ...prevPosts]);
        
        // Wait a moment before fetching to ensure the server has processed the new post
        setTimeout(() => {
          console.log('Refreshing posts after creation');
          fetchPosts();
        }, 1000);
      } else {
        const errorText = await response.text();
        console.error('Failed to create post:', response.status, errorText);
        try {
          const errorJson = JSON.parse(errorText);
          console.error('Error details:', errorJson);
        } catch (e) {
          // Not JSON, use text version
        }
      }
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.content}>
      <header className={styles["top-app-bar"]}>
        <div className={styles["leading-trailing"]}>
          <Link to="/community">
            <IconButton color="default" size="medium">
              <div className={styles.container}>
                <div className={styles["state-layer"]}>
        
                </div>
              </div>
            </IconButton>
          </Link>
        </div>
        <h1 className={styles.headline}>{formattedTopicName}</h1>
      </header>
      
      <main className={styles.home}>
        <section className={styles.section}>
          <div className={styles["title-header"]}>
            <h2 className={styles.title}>About {formattedTopicName}</h2>
          </div>
          
          <div className={styles.topicContent}>
            <p>This is the {formattedTopicName} community page.</p>
          </div>
        </section>

          {/* Post creation form */}
        <section className={styles.section}>
          <div className={styles.postForm}>
            <textarea
              className={styles.postInput}
              placeholder={sessionStorage.getItem("token") ? 
                `Share something about ${formattedTopicName}...` : 
                `Sign in to post about ${formattedTopicName}...`}
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              rows={4}
              disabled={!sessionStorage.getItem("token")}
            />
            <button 
              className={styles.postButton}
              onClick={sessionStorage.getItem("token") ? createPost : redirectToLogin}
              disabled={sessionStorage.getItem("token") ? (loading || !newPostContent.trim()) : false}
            >
              {!sessionStorage.getItem("token") ? 'Sign in to Post' : (loading ? 'Posting...' : 'Post')}
            </button>
          </div>
        </section>

        {/* Posts display with extended debugging */}
        <section className={styles.section}>
          <div className={styles["title-header"]}>
            <h2 className={styles.title}>Posts</h2>
          </div>
          
          {loading ? (
            <p>Loading posts...</p>
          ) : (
            <div className={styles.postList}>
              {posts.length === 0 ? (
                <p>No posts yet for {formattedTopicName}. Be the first to post!</p>
              ) : (
                posts.map((post) => (
                  <div key={post.id} className={styles.postItem}>
                    <div className={styles.postHeader}>
                      <span className={styles.postAuthor}>
                        {post.author && post.author.attributes && post.author.attributes.additionalProp1 && 
                         post.author.attributes.additionalProp1.username ? 
                          post.author.attributes.additionalProp1.username : 
                          (post.author && post.author.email ? post.author.email : `User ${post.authorID || "unknown"}`)}
                      </span>
                      {/* Add delete button if current user is the author */}
                      {parseInt(sessionStorage.getItem("user")) === post.authorID && (
                        <button 
                          className={styles.deleteButton}
                          onClick={() => handleDeletePost(post.id)}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                    <div className={styles.postContent}>
                      {post.content}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};