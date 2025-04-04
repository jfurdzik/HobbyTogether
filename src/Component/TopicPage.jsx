import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import { Button, Snackbar, Alert } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import styles from "../pages/community_page/community.module.css";
import {Box, Typography} from "@mui/material";
import guidestyles from "./styleguide.module.css";
import volleyIcon from "./images/volleyball.png";
import basketIcon from "./images/basketball.png";
import musicIcon from "./images/music.png";
import bookIcon from "./images/book.png";
import movieIcon from "./images/movie.png";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";


import Post from "./Post";
import PostForm from "./PostForm";
import PostingList from "./PostingList";

export const TopicPage = () => {
  const { topicName } = useParams();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [newPostContent, setNewPostContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState({});
  const [postToDelete, setPostToDelete] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [communityDescription, setCommunityDescription] = useState("");
  const [communityData, setCommunityData] = useState(null);
  const [isCreator, setIsCreator] = useState(false);
  const [shareModal, setShareModalVis] = useState(false);
  const [image, setImage] = useState(null);
  const [error, setError] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);


  const [isFollowed, setIsFollowed] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertSeverity, setAlertSeverity] = useState("success");
  
  const token = sessionStorage.getItem("token");
  const userID = sessionStorage.getItem("user");
  const isLoggedIn = !!token && !!userID;


 
  const images = [{src:movieIcon, name:"Movie"},{src:basketIcon, name:"Basket"},{src:musicIcon, name:"Music"},{src:volleyIcon, name:"Volley"},{src:bookIcon, name:"Book"}];

 
  const formattedTopicName = topicName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
    
  const redirectToLogin = () => {
  
    sessionStorage.setItem("loginRedirect", window.location.pathname);
    navigate("/login");
  };

  useEffect(() => {
    if (isLoggedIn && communityData) {
      try {
        if (communityData.creatorID && communityData.creatorID === userID) {
          console.log("Current user is the creator of this community");
          setIsCreator(true);
        } else {
          console.log("Current user is NOT the creator of this community");
          setIsCreator(false);
        }
        
      
        const isDefaultCommunity = !communityData.id || communityData.id.startsWith('default-');
        
        let followedItems = [];
        const followedCommunitiesStr = localStorage.getItem(`selectedHobbies_${userID}`);
        

        if (followedCommunitiesStr) {
          try {
            followedItems = JSON.parse(followedCommunitiesStr);
          } catch (e) {
            console.error("Error parsing followed communities:", e);
            followedItems = [];
          }
        } else {

          const sessionFollowedStr = sessionStorage.getItem(`selectedHobbies_${userID}`);
          if (sessionFollowedStr) {
            try {
              followedItems = JSON.parse(sessionFollowedStr);
            } catch (e) {
              console.error("Error parsing session followed communities:", e);
              followedItems = [];
            }
          }
        }
        

        let isFollowedCommunity = false;
        
     
        if (followedItems.length > 0 && typeof followedItems[0] === 'object' && followedItems[0] !== null) {
      
          if (isDefaultCommunity) {
            isFollowedCommunity = followedItems.some(item => 
              item && item.isDefault && 
              typeof item.name === 'string' && 
              item.name.toLowerCase() === formattedTopicName.toLowerCase());
          } else {
            isFollowedCommunity = followedItems.some(item => 
              item && typeof item.id === 'string' && 
              item.id === communityData.id);

          }
        } else {
        
          isFollowedCommunity = followedItems.some(name => 
            typeof name === 'string' && 
            name.toLowerCase() === formattedTopicName.toLowerCase());
        }
        
        setIsFollowed(isFollowedCommunity);
        
      
        if (token) {
          fetch(`https://webdev.cse.buffalo.edu/hci/api/api/altf4/users/${userID}`, {
            headers: {
              "Content-Type": "application/json",
              "Authorization": "Bearer " + token
            }
          })
          .then(response => response.json())
          .then(userData => {
        
            if (userData.attributes?.selectedHobbiesData) {
              const serverItems = userData.attributes.selectedHobbiesData;
              if (Array.isArray(serverItems)) {
                let serverFollowed = false;
                
                if (isDefaultCommunity) {
                  serverFollowed = serverItems.some(item => 
                    item && item.isDefault && 
                    typeof item.name === 'string' && 
                    item.name.toLowerCase() === formattedTopicName.toLowerCase());
                } else {
                  serverFollowed = serverItems.some(item => 
                    item && typeof item.id === 'string' && 
                    item.id === communityData.id);
                }
                
              
                if (serverFollowed !== isFollowedCommunity) {
                  console.log("Server follow status differs from local, updating to match server");
                  setIsFollowed(serverFollowed);
                  
         
                  localStorage.setItem(`selectedHobbies_${userID}`, JSON.stringify(serverItems));
                  sessionStorage.setItem(`selectedHobbies_${userID}`, JSON.stringify(serverItems));
                }
              }
            }
         
            else if (userData.attributes?.selectedHobbies) {
              const serverNames = userData.attributes.selectedHobbies;
              if (Array.isArray(serverNames)) {
                const serverFollowed = serverNames.some(name => 
                  typeof name === 'string' && 
                  name.toLowerCase() === formattedTopicName.toLowerCase());
                  
             
                if (serverFollowed !== isFollowedCommunity) {
                  console.log("Server follow status differs from local, updating to match server");
                  setIsFollowed(serverFollowed);
                  
               
                  const newFormatItems = convertToNewFormat(serverNames);
                  
               
                  localStorage.setItem(`selectedHobbies_${userID}`, JSON.stringify(newFormatItems));
                  sessionStorage.setItem(`selectedHobbies_${userID}`, JSON.stringify(newFormatItems));
                }
              }
            }
          })
          .catch(error => {
            console.error("Error checking server follow status:", error);
          });
        }
      } catch (error) {
        console.error("Error checking if community is followed:", error);
      }
    }
  }, [isLoggedIn, userID, formattedTopicName, communityData, token]);
  

  const convertToNewFormat = (namesArray) => {
    if (!Array.isArray(namesArray)) return [];
    
  
    const communitiesStr = localStorage.getItem("customCommunities");
    let storedCommunities = [];
    
    if (communitiesStr) {
      try {
        storedCommunities = JSON.parse(communitiesStr);
      } catch (e) {
        console.error("Error parsing stored communities:", e);
      }
    }
    
 
    return namesArray
      .filter(name => typeof name === 'string')
      .map(name => {
     
        const matchingCommunity = storedCommunities.find(c => 
          c && c.name && typeof c.name === 'string' && 
          c.name.toLowerCase() === name.toLowerCase());
        
        if (matchingCommunity) {
          return {
            id: matchingCommunity.id,
            name: matchingCommunity.name,
            isDefault: false
          };
        }
        
        // Default community
        return {
          name: name,
          isDefault: true
        };
      });
  };
  

  const handleFollowToggle = async () => {
    if (!isLoggedIn) {
      redirectToLogin();
      return;
    }

    try {

      const isDefaultCommunity = !communityData || !communityData.id || communityData.id.startsWith('default-');
      
   
      const communityToStore = isDefaultCommunity
        ? { 
            name: formattedTopicName, 
            isDefault: true 
          }
        : { 
            id: communityData.id, 
            name: communityData.name, 
            isDefault: false 
          };
      

      let followedItems = [];
      const followedCommunitiesStr = localStorage.getItem(`selectedHobbies_${userID}`);
      
      if (followedCommunitiesStr) {
        try {
          followedItems = JSON.parse(followedCommunitiesStr);
        } catch (e) {
          console.error("Error parsing followed communities:", e);
        }
      }
      

      if (followedItems.length > 0 && typeof followedItems[0] === 'string') {
        followedItems = convertToNewFormat(followedItems);
      }
      
      if (isFollowed) {
      
        if (isDefaultCommunity) {
          followedItems = followedItems.filter(item => 
            !(item.isDefault && 
              typeof item.name === 'string' && 
              item.name.toLowerCase() === formattedTopicName.toLowerCase()));
        } else {
          followedItems = followedItems.filter(item => 
            !(item.id === communityData.id));
        }
        setAlertMessage("Community removed");
        setAlertSeverity("info");
      } else {
     
        const alreadyExists = isDefaultCommunity
          ? followedItems.some(item => 
              item.isDefault && 
              typeof item.name === 'string' && 
              item.name.toLowerCase() === formattedTopicName.toLowerCase())
          : followedItems.some(item => item.id === communityData.id);
          
        if (!alreadyExists) {
          followedItems.push(communityToStore);

        }
        setAlertMessage("Community added");
        setAlertSeverity("success");
      }

      
    
      localStorage.setItem(`selectedHobbies_${userID}`, JSON.stringify(followedItems));
      sessionStorage.setItem(`selectedHobbies_${userID}`, JSON.stringify(followedItems));
      
    
      setIsFollowed(!isFollowed);
      setAlertOpen(true);
      
   
      if (token) {
        try {
       
          const userResponse = await fetch(`https://webdev.cse.buffalo.edu/hci/api/api/altf4/users/${userID}`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "Authorization": "Bearer " + token
            }
          });

          if (userResponse.ok) {
            const userData = await userResponse.json();

            
           
            const followedNames = followedItems.map(item => item.name);
            
           
            const updatedAttributes = {
              ...userData.attributes,
              selectedHobbies: followedNames, 
              selectedHobbiesData: followedItems 
            };

            
       
            const updateResponse = await fetch(`https://webdev.cse.buffalo.edu/hci/api/api/altf4/users/${userID}`, {

              method: "PATCH",
              headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
              },
              body: JSON.stringify({
                attributes: updatedAttributes
              })
            });
            
            if (!updateResponse.ok) {
              console.error("Failed to update user data on server:", await updateResponse.text());
            }
          }
        } catch (error) {
          console.error("Error updating user hobbies on server:", error);
        }
      }
    } catch (error) {
      console.error("Error updating followed communities:", error);
    }
  };

  const handleEditCommunity = () => {
    if (!isLoggedIn) {
      redirectToLogin();
      return;
    }

    if (communityData) {
      navigate("/create-community", { 
        state: { 
          editMode: true, 
          community: communityData 
        } 
      });
    }
  };
  
  const handleAlertClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setAlertOpen(false);
  };

  useEffect(() => {
    const loadCommunityData = async () => {
      try {
        console.log("Loading community data for:", formattedTopicName);
        
        const communityId = sessionStorage.getItem("currentCommunityId");
        const communityNameFromSession = sessionStorage.getItem("currentCommunityName");
        
        if (communityId) {
          console.log(`Found community ID in session: ${communityId}`);
          
          const communitiesStr = localStorage.getItem("customCommunities");
          if (communitiesStr) {
            const communities = JSON.parse(communitiesStr);
            
            let community = communities.find(c => c.id === communityId);
            
            if (!community && !communityId.startsWith('default-')) {
              community = communities.find(c => 
                c.name.toLowerCase() === formattedTopicName.toLowerCase());
            }
            
            if (community) {
              console.log("Found community in localStorage:", community);
              setCommunityData(community);
              if (community.description) {
                setCommunityDescription(community.description);
              }

              return;
            }
          }
        } else {
          console.log("No community ID in session, searching by name");
          const communitiesStr = localStorage.getItem("customCommunities");
          if (communitiesStr) {
            const communities = JSON.parse(communitiesStr);
            const community = communities.find(c => 
              c.name.toLowerCase() === formattedTopicName.toLowerCase());
            
            if (community) {
              console.log("Found community by name:", community);
              setCommunityData(community);
              if (community.description) {
                setCommunityDescription(community.description);
              }
              
              sessionStorage.setItem("currentCommunityId", community.id);
              sessionStorage.setItem("currentCommunityName", community.name);
              
              return;
            }
          }
        }
        
        if (communityId && communityId.startsWith('default-') && communityNameFromSession) {
          const defaultCommunity = {
            id: communityId,
            name: communityNameFromSession,
            description: `This is the ${communityNameFromSession} community page.`,
            isDefault: true
          };
          console.log("Created virtual community data for default community:", defaultCommunity);
          setCommunityData(defaultCommunity);
          setCommunityDescription(defaultCommunity.description);
          return;
        }

        console.log("No community data found, using defaults");
        setCommunityDescription(`This is the ${formattedTopicName} community page.`);
      } catch (error) {
        console.error("Error loading community data:", error);
        setCommunityDescription(`This is the ${formattedTopicName} community page.`);
      }
    };
    
    loadCommunityData();

    if (token) {
      const fetchCommunityInfo = async () => {
        try {
          const apiUrl = "https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts";
          const response = await fetch(apiUrl, {
            headers: {
              "Content-Type": "application/json",
              "Authorization": "Bearer " + token
            }
          });

          
          if (response.ok) {
            const data = await response.json();
            
          
            const communityId = sessionStorage.getItem("currentCommunityId");
            
     
            let communityPost = null;
            
            if (communityId) {
              communityPost = Array.isArray(data) ? 
                (Array.isArray(data[0]) ? data[0] : data)
                  .find(post => 
                    post.attributes?.type === "community" && 
                    post.attributes?.communityId === communityId
                  ) : 
                null;
            }
            
           
            if (!communityPost) {
              communityPost = Array.isArray(data) ? 
                (Array.isArray(data[0]) ? data[0] : data)
                  .find(post => 
                    post.attributes?.type === "community" && 
                    post.content.toLowerCase() === formattedTopicName.toLowerCase()
                  ) : 
                null;
            }
            
            if (communityPost) {
            
              const fetchedCommunityData = {
                name: communityPost.content,
                description: communityPost.attributes?.description || "",
                imageUrl: communityPost.attributes?.imageUrl || "",
                id: communityPost.attributes?.communityId || `server-${communityPost.id}`,
                serverId: communityPost.id,
                creatorID: communityPost.attributes?.creatorID || communityPost.authorID.toString()
              };
              
              setCommunityData(fetchedCommunityData);
              
              if (communityPost.attributes?.description) {
                setCommunityDescription(communityPost.attributes.description);
              }
              

              sessionStorage.setItem("currentCommunityId", fetchedCommunityData.id);
              sessionStorage.setItem("currentCommunityName", fetchedCommunityData.name);
            }
          }
        } catch (error) {
          console.error("Error fetching community info:", error);
        }
      };

      fetchCommunityInfo();
    }
  }, [formattedTopicName, token]);


  const loadPosts = () => {
    if (!communityData || !communityData.id) {
      console.log('No community data available, skipping post fetch');
      return;
    }
    
    const communityId = communityData.id;
    console.log(`Fetching posts for community ID: ${communityId}`);
    
    if (sessionStorage.getItem("token")) {
      setLoading(true);
      let url = process.env.REACT_APP_API_PATH + "/posts";
      
      fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + sessionStorage.getItem("token"),
        },
      })
        .then((res) => res.json())
        .then((result) => {
          if (result) {
            setIsLoaded(true);
            
            const flatData = Array.isArray(result[0]) ? result[0] : result;
            
            const topicPosts = flatData.filter(post => {
              if (post.attributes?.type === "community") {
                return false;
              }
              
              return post.attributes && 
                    post.attributes.communityId === communityId;
            });
            
            console.log(`Found ${topicPosts.length} posts for community ID ${communityId}:`, topicPosts);
            setPosts(topicPosts);
          }
        })
        .catch((err) => {
          setIsLoaded(true);
          setError(err);
          console.log("ERROR loading posts");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };

 
  const handleCreatePost = (postText, imageURL) => {
    if (!communityData || !communityData.id) {
      console.log('No community data available, cannot create post');
      return;
    }
    
    const communityId = communityData.id;
    
    fetch(process.env.REACT_APP_API_PATH + "/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + sessionStorage.getItem("token"),
      },
      body: JSON.stringify({
        authorID: sessionStorage.getItem("user"),
        content: postText,
        imageURL: imageURL || null,
        attributes: {
          topic: topicName,
          communityId: communityId,
        },
      }),
    })
      .then((res) => res.json())
      .then(
        () => {
          loadPosts();
          setAlertMessage("Post created successfully");
          setAlertSeverity("success");
          setAlertOpen(true);
        },
        (error) => {
          console.error("Error creating post:", error);
          setAlertMessage("Failed to create post");
          setAlertSeverity("error");
          setAlertOpen(true);
        }
      );
  };


  useEffect(() => {
    if (communityData) {
      loadPosts();
    }
  }, [communityData]);


  const CommunityPostForm = () => {
    const [postText, setPostText] = useState("");
    const [image, setImage] = useState(null);
    const [imageURL, setImageURL] = useState("");
    
    const handleImageUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImage(file);
          setImageURL(reader.result);
        };
        reader.readAsDataURL(file);
      }
    };
    
    const submitHandler = (e) => {
      e.preventDefault();
      
    
      if (!sessionStorage.getItem("token")) {
        redirectToLogin();
        return;
      }
      
      if (!postText.trim() && !imageURL) return;
      
      handleCreatePost(postText, imageURL);
      setPostText("");
      setImage(null);
      setImageURL("");
    };
    
    return (
      <div className={styles.postForm}>
        <div className={styles.postSection}>
          <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '2vh'}}>
            <Typography variant="h6" sx={{marginBottom: '30px'}}>Create Post</Typography>
  
         
            <Box
                sx={{
                  border: '2px solid #ddd',
                  padding: '20px',
                  borderRadius: '8px',
                  textAlign: 'center',
                  minWidth: '100%',
                  cursor: sessionStorage.getItem("token") ? 'pointer' : 'not-allowed',
                  boxShadow: "0vmin 0.5vmin 1vmin #cccccc",
                  backgroundColor: "#f8f8f8",
                  opacity: sessionStorage.getItem("token") ? 1 : 0.7
                }}
            >
              {imageURL && <img src={imageURL} alt="Uploaded preview" style={{maxWidth: '100%', maxHeight: '200px'}}/>}

              <input
                  type="file"
                  accept="image/*"
                  style={{display: 'none'}}
                  onChange={handleImageUpload}
                  id="imageUpload"
                  disabled={!sessionStorage.getItem("token")}
              />
              <label htmlFor="imageUpload">
                <Button 
                  variant="outlined" 
                  component="span" 
                  sx={{
                    marginBottom: '10px',
                    pointerEvents: sessionStorage.getItem("token") ? 'auto' : 'none'
                  }}
                  disabled={!sessionStorage.getItem("token")}
                >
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
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              rows={4}
              disabled={!sessionStorage.getItem("token")}
          />
        </div>
        <button
            className={styles.postButton}
            onClick={submitHandler}
            disabled={sessionStorage.getItem("token") ? (loading || (!postText.trim() && !imageURL)) : false}
        >
          {!sessionStorage.getItem("token") ? 'Sign in to Post' : (loading ? 'Posting...' : 'Post')}
        </button>
      </div>
    );
  };

  return (
    <div className={styles.content}>
      <header className={styles["top-app-bar"]}>
        <div className={styles["leading-trailing"]}>
          <Link to="/community">
          <IconButton 
              color="default" 
              size="large"
              sx={{ 
                color: "white", 
                margin: "10px",
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)'
                }
              }}
            >
              <ArrowBackIcon fontSize="large" />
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
            <div style={{display: 'flex', marginLeft: 'auto', gap: '10px'}}>
              {isLoggedIn && isCreator && (
                  <Button
                      variant="outlined"
                      onClick={handleEditCommunity}
                      sx={{
                        borderRadius: "20px",
                        padding: "8px 16px",
                        borderColor: "#4696e5",
                        color: "#4696e5",
                        "&:hover": {
                          borderColor: "#2173c8",
                          backgroundColor: "rgba(70, 150, 229, 0.04)"
                        }
                      }}
                      startIcon={<EditIcon/>}
                  >
                    Edit
                  </Button>
              )}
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
            </div>

            <div className={styles.topicContent}>
              <p>{communityDescription}</p>
            </div>
        </section>

        <section className={styles.section}>
        
          <CommunityPostForm />
        </section>

        <section className={styles.section}>
          <div className={styles["title-header"]}>
            <h2 className={styles.title}>Posts</h2>
          </div>
          
        
          <PostingList
            posts={posts}
            error={error}
            isLoaded={isLoaded}
            type="postlist"
            loadPosts={loadPosts}
          />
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
  );
};

export default TopicPage;