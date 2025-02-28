import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import styles from "../pages/community_page/community.module.css";


export const TopicPage = () => {
  const { topicName } = useParams();
  const [posts, setPosts] = useState([]);
  const [newPostContent, setNewPostContent] = useState("");
  const [loading, setLoading] = useState(false);

  // Format topic name for display
  const formattedTopicName = topicName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  // Set token manually for development/testing
  useEffect(() => {
    localStorage.setItem("token", "altf4|Z0x_yecyNTHj0lMyd1eayheJD1iN5BMAb8fz-ZIQTdw");
    localStorage.setItem("userID", "559");
  }, []);

  // Fetch posts for this topic
  useEffect(() => {
    fetchPosts();
  }, [topicName]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      
      // Fetch all posts and filter by topic on client side
      const apiUrl = `https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts`;
      const token = localStorage.getItem("token");
      
      console.log('Fetching posts from:', apiUrl);
      
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('Raw API response:', data);
        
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

    try {
      setLoading(true);
      
      const apiUrl = "https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts";
      const token = localStorage.getItem("token");
      const userID = parseInt(localStorage.getItem("userID") || "559");
      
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
              placeholder={`Share something about ${formattedTopicName}...`}
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              rows={4}
            />
            <button 
              className={styles.postButton}
              onClick={createPost}
              disabled={loading || !newPostContent.trim()}
            >
              {loading ? 'Posting...' : 'Post'}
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