import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import { Button, Snackbar, Alert } from "@mui/material";
import styles from "../pages/community_page/community.module.css";
import {Box, Typography} from "@mui/material";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import DeleteButton from "./DeleteButton";
import DeleteCancel from "./DeleteCancel";
import DeleteConfirm from "./DeleteConfirm";
import guidestyles from "./styleguide.module.css";
import volleyIcon from "./images/volleyball.png";
import basketIcon from "./images/basketball.png";
import musicIcon from "./images/music.png";
import bookIcon from "./images/book.png";
import movieIcon from "./images/movie.png";

export const TopicPage = () => {
  const { topicName } = useParams();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [newPostContent, setNewPostContent] = useState("");
  const [image, setImage] = useState(null); // To store the selected image URL
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState({});
  const [postToDelete, setPostToDelete] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [communityDescription, setCommunityDescription] = useState("");
  const [shareModal, setShareModalVis] = useState(false);
  
  // Follow feature state
  const [isFollowed, setIsFollowed] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertSeverity, setAlertSeverity] = useState("success");
  
  // Check if user is logged in
  const token = sessionStorage.getItem("token");
  const userID = sessionStorage.getItem("user");
  const isLoggedIn = !!token && !!userID;

  //Placeholder images for profiles in share.
  const images = [{src:movieIcon, name:"Movie"},{src:basketIcon, name:"Basket"},{src:musicIcon, name:"Music"},{src:volleyIcon, name:"Volley"},{src:bookIcon, name:"Book"}];

  // Format topic name for display
  const formattedTopicName = topicName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
    
  // Navigate to login page
  const redirectToLogin = () => {
    navigate("/login");
  };
  
  // Check if community is followed
  useEffect(() => {
    if (isLoggedIn) {
      try {
        // First find the exact community name (preserving case)
        let exactCommunityName = formattedTopicName;
        
        // Check localStorage for custom communities to get exact case
        const communitiesStr = localStorage.getItem("customCommunities");
        if (communitiesStr) {
          const communities = JSON.parse(communitiesStr);
          const matchingCommunity = communities.find(c => 
            c.name.toLowerCase() === formattedTopicName.toLowerCase());
          
          if (matchingCommunity) {
            exactCommunityName = matchingCommunity.name;
          }
        }
        
        // Check if this community is in followed list
        const followedCommunitiesStr = localStorage.getItem(`selectedHobbies_${userID}`);
        if (followedCommunitiesStr) {
          const followedCommunities = JSON.parse(followedCommunitiesStr);
          // Case-insensitive check for membership
          setIsFollowed(followedCommunities.some(name => 
            name.toLowerCase() === formattedTopicName.toLowerCase()));
          return;
        }
        
        // Fall back to session storage
        const sessionFollowedStr = sessionStorage.getItem(`selectedHobbies_${userID}`);
        if (sessionFollowedStr) {
          const followedCommunities = JSON.parse(sessionFollowedStr);
          // Case-insensitive check for membership
          setIsFollowed(followedCommunities.some(name => 
            name.toLowerCase() === formattedTopicName.toLowerCase()));
        }
      } catch (error) {
        console.error("Error checking if community is followed:", error);
      }
    }
  }, [isLoggedIn, userID, formattedTopicName]);
  
  // Handle follow/unfollow
  const handleFollowToggle = async () => {
    if (!isLoggedIn) {
      redirectToLogin();
      return;
    }
    
    try {
      // First find the exact community name (preserving case)
      let exactCommunityName = formattedTopicName;
      let communityToRemove = null;
      
      // Check localStorage for custom communities to get exact case
      const communitiesStr = localStorage.getItem("customCommunities");
      if (communitiesStr) {
        const communities = JSON.parse(communitiesStr);
        const matchingCommunity = communities.find(c => 
          c.name.toLowerCase() === formattedTopicName.toLowerCase());
        
        if (matchingCommunity) {
          exactCommunityName = matchingCommunity.name;
        }
      }
      
      // Get current followed communities
      const followedCommunitiesStr = localStorage.getItem(`selectedHobbies_${userID}`) || "[]";
      let followedCommunities = JSON.parse(followedCommunitiesStr);
      
      if (isFollowed) {
        // Find the exact name of the followed community (might have different case)
        communityToRemove = followedCommunities.find(name => 
          name.toLowerCase() === formattedTopicName.toLowerCase());
          
        // Remove this community
        followedCommunities = followedCommunities.filter(name => 
          name.toLowerCase() !== formattedTopicName.toLowerCase());
        setAlertMessage("Community removed");
        setAlertSeverity("info");
      } else {
        // Add this community with exact case
        if (!followedCommunities.some(name => 
          name.toLowerCase() === exactCommunityName.toLowerCase())) {
          followedCommunities.push(exactCommunityName);
        }
        setAlertMessage("Community added");
        setAlertSeverity("success");
      }
      
      // Update local and session storage
      localStorage.setItem(`selectedHobbies_${userID}`, JSON.stringify(followedCommunities));
      sessionStorage.setItem(`selectedHobbies_${userID}`, JSON.stringify(followedCommunities));
      
      // Toggle followed state
      setIsFollowed(!isFollowed);
      setAlertOpen(true);
      
      // Update server if user is logged in
      if (token) {
        try {
          // Get current user data
          const userResponse = await fetch(`https://webdev.cse.buffalo.edu/hci/api/api/altf4/users/${userID}`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "Authorization": "Bearer " + token
            }
          });
          
          if (userResponse.ok) {
            const userData = await userResponse.json();
            
            // Update attributes with followed communities
            const updatedAttributes = {
              ...userData.attributes,
              selectedHobbies: followedCommunities
            };
            
            // Send update
            await fetch(`https://webdev.cse.buffalo.edu/hci/api/api/altf4/users/${userID}`, {
              method: "PATCH",
              headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
              },
              body: JSON.stringify({
                attributes: updatedAttributes
              })
            });
          }
        } catch (error) {
          console.error("Error updating user hobbies on server:", error);
        }
      }
    } catch (error) {
      console.error("Error updating followed communities:", error);
    }
  };
  
  // Handle alert close
  const handleAlertClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setAlertOpen(false);
  };

  // Load community description
  useEffect(() => {
    const loadCommunityDescription = () => {
      try {
        // First check localStorage for custom communities
        const communitiesStr = localStorage.getItem("customCommunities");
        if (communitiesStr) {
          const communities = JSON.parse(communitiesStr);
          const communityName = formattedTopicName.toLowerCase();
          
          // Find the community with matching name
          const community = communities.find(c => 
            c.name.toLowerCase() === communityName);
          
          if (community && community.description) {
            setCommunityDescription(community.description);
            return;
          }
        }
        
        // Fallback to sessionStorage
        const sessionCommunitiesStr = sessionStorage.getItem("customCommunities");
        if (sessionCommunitiesStr) {
          const communities = JSON.parse(sessionCommunitiesStr);
          const communityName = formattedTopicName.toLowerCase();
          
          // Find the community with matching name
          const community = communities.find(c => 
            c.name.toLowerCase() === communityName);
          
          if (community && community.description) {
            setCommunityDescription(community.description);
            return;
          }
        }
        
        // Set default description if not found
        setCommunityDescription(`This is the ${formattedTopicName} community page.`);
      } catch (error) {
        console.error("Error loading community description:", error);
        setCommunityDescription(`This is the ${formattedTopicName} community page.`);
      }
    };
    
    loadCommunityDescription();
    
    // Also try to fetch from server
    const fetchCommunityInfo = async () => {
      try {
        const token = sessionStorage.getItem("token");
        if (!token) return;
        
        const apiUrl = "https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts";
        const response = await fetch(apiUrl, {
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          
          // Find community posts
          const communityPosts = Array.isArray(data) ? 
            (Array.isArray(data[0]) ? data[0] : data)
              .filter(post => 
                post.attributes?.type === "community" && 
                post.content.toLowerCase() === formattedTopicName.toLowerCase()
              ) : 
            [];
          
          if (communityPosts.length > 0) {
            // Use the first matching community post
            const communityPost = communityPosts[0];
            if (communityPost.attributes?.description) {
              setCommunityDescription(communityPost.attributes.description);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching community info:", error);
      }
    };
    
    fetchCommunityInfo();
  }, [formattedTopicName]);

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
      
      const token = sessionStorage.getItem("token");
      
      const apiUrl = `https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts`;
      
      console.log('Fetching posts from:', apiUrl);
      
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
        
        console.log('All retrieved posts:', data.flat ? data.flat() : data);
        
        const samplePosts = Array.isArray(data) && data.length > 0 ? (Array.isArray(data[0]) ? data[0].slice(0, 4) : data.slice(0, 4)) : [];
        console.log('Sample posts with author info:', samplePosts.map(post => ({
          id: post.id,
          authorID: post.authorID, 
          content: post.content?.substring(0, 20) + '...',
          attributes: post.attributes,
          image: post.attributes.image
        })));
        
        if (Array.isArray(data)) {
          console.log('Response is an array with length:', data.length);
          
          if (data.length >= 1) {
            console.log('First element type:', typeof data[0]);
            console.log('First element:', data[0]);
            
            if (Array.isArray(data[0])) {
              console.log('First element is an array with length:', data[0].length);
              
              const topicPosts = data[0].filter(post => {
                if (post.attributes?.type === "community") {
                  return false;
                }
                
                console.log('Checking post attributes:', post.attributes);
                return post.attributes && 
                      post.attributes.topic && 
                      post.attributes.topic.toLowerCase() === topicName.toLowerCase();
              });
              
              console.log(`Found ${topicPosts.length} posts for topic "${topicName}":`, topicPosts);
              setPosts(topicPosts);
            } else {
              console.log('First element is not an array, using whole data array');
              const topicPosts = data.filter(post => {
                if (post.attributes?.type === "community") {
                  return false;
                }
                
                return post.attributes && 
                  post.attributes.topic && 
                  post.attributes.topic.toLowerCase() === topicName.toLowerCase();
              });
              console.log(`Found ${topicPosts.length} posts for topic "${topicName}":`, topicPosts);
              setPosts(topicPosts);
            }
          } else {
            console.log('Empty array received');
            setPosts([]);
          }
        } else {
          console.log('Response is not an array, type:', typeof data);
          setPosts([]); 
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

    const token = sessionStorage.getItem("token");
    const userID = sessionStorage.getItem("user");
    
    if (!token || !userID) {
      alert("Please sign in to create a post.");
      return;
    }

    try {
      setLoading(true);
      
      const apiUrl = "https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts";
      const token = sessionStorage.getItem("token");
      const userID = parseInt(sessionStorage.getItem("user"));
      
      const postData = {
        authorID: userID,
        content: newPostContent,
        attributes: {
          topic: topicName,
          image: image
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
        setImage(() => null);
        const responseData = await response.json();
        console.log('Post created successfully, API response:', responseData);
        
        setNewPostContent("");
        
        const newPost = {
          id: responseData.id,
          authorID: userID,
          content: newPostContent,
          created: new Date().toISOString(),
          attributes: {
            topic: topicName,
            image: image
          }
        };
        
        console.log('Adding new post to local state:', newPost);
        
        setPosts(prevPosts => [newPost, ...prevPosts]);
        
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
        }
      }
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setLoading(false);
    }
  };


  // Handle file input change (when a user selects a file)
  const handleImageUpload = (e) => {
    const file = e.target.files[0]; // Get the first file (if multiple files are allowed, you can loop over them)
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result); // Set the image data as the base64 URL
      };
      reader.readAsDataURL(file); // Read the file as a data URL
    }
  };

  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleSelect = (index) => {
    setSelectedIndex(index);
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };



  return (
      <div>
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
        <h1 className={styles.headline}>
          {(() => {
            const communitiesStr = localStorage.getItem("customCommunities");
            if (communitiesStr) {
              const communities = JSON.parse(communitiesStr);
              const matchingCommunity = communities.find(c => 
                c.name.toLowerCase() === formattedTopicName.toLowerCase());
              
              if (matchingCommunity) {
                return matchingCommunity.name;
              }
            }
            return formattedTopicName;
          })()}
        </h1>
      </header>
      
      <main className={styles.home}>
        <section className={styles.section}>
          <div className={styles["title-header"]}>
            <h2 className={styles.title}>
              About {(() => {
                const communitiesStr = localStorage.getItem("customCommunities");
                if (communitiesStr) {
                  const communities = JSON.parse(communitiesStr);
                  const matchingCommunity = communities.find(c => 
                    c.name.toLowerCase() === formattedTopicName.toLowerCase());
                  
                  if (matchingCommunity) {
                    return matchingCommunity.name;
                  }
                }
                return formattedTopicName;
              })()}
            </h2>
            <Button
              variant="contained"
              onClick={handleFollowToggle}
              sx={{
                backgroundColor: isFollowed ? "#E15D5D" : "#4CAF50",
                borderRadius: "20px",
                padding: "8px 16px",
                marginLeft: "auto",
                "&:hover": {
                  backgroundColor: isFollowed ? "#B34A4A" : "#388E3C"
                }
              }}
            >
              {isFollowed ? "Unfollow" : "Follow"}
            </Button>
          </div>
          
          <div className={styles.topicContent}>
            <p>{communityDescription}</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.postForm}>
            <div className={styles.postSection}>
              <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '2vh'}}>
                <Typography variant="h6" sx={{marginBottom: '30px'}}>Create Post</Typography>

                {/* Box to handle the file upload */}
                <Box
                    sx={{
                      border: '2px solid #ddd',
                      padding: '20px',
                      borderRadius: '8px',
                      textAlign: 'center',
                      minWidth: '100%',
                      cursor: 'pointer',
                      boxShadow: "0vmin 0.5vmin 1vmin #cccccc",
                      backgroundColor: "#f8f8f8"
                    }}
                >

                  {image && <img src={image} alt="Uploaded preview" style={{maxWidth: '100%', maxHeight: '200px'}}/>}

                  <input
                      type="file"
                      accept="image/*"
                      style={{display: 'none'}}
                      onChange={handleImageUpload}
                      id="imageUpload"
                  />
                  <label htmlFor="imageUpload">
                    <Button variant="outlined" component="span" sx={{marginBottom: '10px'}}>
                      Select Image
                    </Button>
                  </label>
                </Box>
              </Box>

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
            </div>
            <button
                className={styles.postButton}
                onClick={sessionStorage.getItem("token") ? createPost : redirectToLogin}
                disabled={sessionStorage.getItem("token") ? (loading || !newPostContent.trim()) : false}
            >
              {!sessionStorage.getItem("token") ? 'Sign in to Post' : (loading ? 'Posting...' : 'Post')}
            </button>
          </div>
        </section>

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
                      <div>
                      <button
                          className={styles.shareButton}
                          onClick={() => {setShareModalVis(() => !shareModal); console.log(shareModal)}}
                      >
                        Share
                      </button>

                      {parseInt(sessionStorage.getItem("user")) === post.authorID && (
                          <button
                              className={styles.deleteButton}
                              onClick={() => handleDeletePost(post.id)}
                          >
                            Delete
                          </button>
                      )}</div>
                    </div>
                    <div className={styles.postContent}>
                      <Box sx={{display: "flex", flexDirection: "column"}}>
                        <img src={post.attributes.image} className={styles.renderImages}/>
                        <Box sx = {{backgroundColor: "#e8e8e8", padding: "10px 20px", borderRadius: "10px", boxShadow: "0vmin 0.5vmin 1vmin #c9c7c7", textAlign: "left"}}>
                      {post.content}
                        </Box>
                        </Box>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </section>
      </main>
      
      <Snackbar 
        open={alertOpen} 
        autoHideDuration={3000} 
        onClose={handleAlertClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleAlertClose} severity={alertSeverity} variant="filled">
          {alertMessage}
        </Alert>
      </Snackbar>


    </div>

      {shareModal && (
          <Box sx={{top: 0, left: 0,position: "fixed", zIndex: "2000", height: "100%", width: "100%", backgroundColor: "rgba(0, 0, 0, 0.5)"}}>
            <Box sx={{
              top: "25%",
              left: "33%",
              position: "fixed",
              zIndex: "2000",
              height: "50%",
              width: "50%",
              backgroundColor: "white",
              borderRadius: "20px"
            }}>
              <div className={styles.modalHeader}>Share</div>
              <div className={styles.carouselContainer}>
                <Slider {...settings}>
                  {images.map((image, index) => (
                      <div key={index} className={`${styles.iconSlide} ${selectedIndex === index ? styles.selected : ""}`} onClick={() => handleSelect(index)}>
                        <div className={styles.iconContainer}>
                          <img src={image.src} alt={image.name} className={styles.iconImage}/>
                          <p className={styles.iconName}>{image.name}</p>
                        </div>
                      </div>
                  ))}
                </Slider>
              </div>
              <button
                  className={styles.shareButton}
                  style={{marginTop: "50px", height: "40px", width: "100px", fontSize: "3vmin"}}
                  onClick={() => {
                    setShareModalVis(() => !shareModal);
                  }}
              >
                Send
              </button>
            </Box>
          </Box>
      )}
      </div>
  );
};