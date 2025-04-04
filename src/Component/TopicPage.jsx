import React, { useState, useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import { Button, Snackbar, Alert } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import styles from "../pages/community_page/community.module.css";
import {Box, Typography, Fade} from "@mui/material";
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
import defaultProfile from "./images/defaultProfile.jpg";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { socket } from "../App";
import CloseIcon from '@mui/icons-material/Close';

// Import post components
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
  const [errorMessage, setErrorMessage] = useState(false);
  const [connections, setConnections] = useState([]);
  const [blockModal, setBlockModal] = useState(false);
  const [userToBlock, setUserToBlock] = useState("");
  const [userToBlockID, setUserToBlockID] = useState("");
  const [connectionID, setConnectionID] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [selectedUserID, setSelectedUserID] = useState("");

  // Follow feature state
  const [isFollowed, setIsFollowed] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertSeverity, setAlertSeverity] = useState("success");
  
  const token = sessionStorage.getItem("token");
  const userID = sessionStorage.getItem("user");
  const isLoggedIn = !!token && !!userID;
  
  // User refs for friends and blocked users
  const blockUsers = useRef([]);
  const friends = useRef([]);

  //Placeholder images for profiles in share.
  const images = [{src:movieIcon, name:"Movie"},{src:basketIcon, name:"Basket"},{src:musicIcon, name:"Music"},{src:volleyIcon, name:"Volley"},{src:bookIcon, name:"Book"}];

  //Format topic name for display
  const formattedTopicName = topicName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
    
  const redirectToLogin = () => {
    // Store the current location to redirect back after login
    sessionStorage.setItem("loginRedirect", window.location.pathname);
    navigate("/login");
  };

  // Handle showing popup for image size error
  const showPopup = () => {
    setErrorMessage(() => true);
    setTimeout(() => setErrorMessage(() => false), 3000); // Hide after 3 seconds
  };

  // Handle file input change (when a user selects a file)
  const handleImageUpload = (e) => {
    const file = e.target.files[0]; // Get the uploaded file
    const maxSize = 1 * 1024 * 1024; // 1MB in bytes

    if (file) {
      if (file.size > maxSize) {
        setImage(null);
        showPopup();
      } else {
        setImage(URL.createObjectURL(file)); // Create a preview URL
      }
    }
  };

  // Slider settings for friends list
  const settings = {
    dots: true,
    infinite: false,
    slidesToShow: friends.current.length,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  // variable for userToken to check authorization
  const userToken = sessionStorage.getItem("token");

  // Load friend list on component mount
  useEffect(() => {
    const currentUser = sessionStorage.getItem("user");
    console.log("Current User ID (on FriendList load):", currentUser);
    loadFriends();
  }, []);

  const [blockedUsers, setBlockedUsers] = useState(
    JSON.parse(localStorage.getItem("blockedUsers")) || []
  );

  // Log the blocked users list whenever it changes
  useEffect(() => {
    console.log("Blocked Users List (updated):", blockedUsers);
  }, [blockedUsers]); // <-- Runs every time blockedUsers updates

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
  
  // Handle follow/unfollow - UPDATED to store ID and name
  const handleFollowToggle = async () => {
    if (!isLoggedIn) {
      redirectToLogin();
      return;
    }

    try {
      // Determine if we're dealing with a default or custom community
      const isDefaultCommunity = !communityData || !communityData.id || communityData.id.startsWith('default-');
      
      // Create the community object to store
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
      
      // Get current followed communities
      let followedItems = [];
      const followedCommunitiesStr = localStorage.getItem(`selectedHobbies_${userID}`);
      
      if (followedCommunitiesStr) {
        try {
          followedItems = JSON.parse(followedCommunitiesStr);
        } catch (e) {
          console.error("Error parsing followed communities:", e);
        }
      }
      
      // Convert old format (array of names) to new format (array of objects with id and name)
      if (followedItems.length > 0 && typeof followedItems[0] === 'string') {
        followedItems = convertToNewFormat(followedItems);
      }
      
      if (isFollowed) {
        // Remove this community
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
        // Add this community
        // First check if it's already in the list (shouldn't be, but check anyway)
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

  // Function to load friends list for sharing
  const loadFriends = () => {
    if (!userToken || !userID) {
      console.error("❌ No token or user ID found. Redirecting to login.");
      alert("Session expired! Please log in again.");
      navigate("/");
      return;
    }

    const apiUrl = `${process.env.REACT_APP_API_PATH}/connections?anyUserID=${userID}`;

    console.log("🔄 Fetching friends list from:", apiUrl);
    console.log("🔑 Using token:", userToken);

    fetch(apiUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + userToken,
      },
    })
      .then((res) => {
        console.log("📡 Response status:", res.status);
        if (res.status === 401) {
          console.error("❌ Unauthorized (401). Redirecting to login.");
          alert("Session expired! Please log in again.");
          navigate("/");
          return;
        }
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.json();
      })
      .then(
        (result) => {
          console.log("✅ Friends list fetched successfully:", result);
          setIsLoaded(true);
          let connections = result[0];
          for (let i = 0; i < connections.length; i++) {
            let myConnection = connections[i];
            if (myConnection.attributes.status === "blocked"){
              console.log(myConnection.fromUserID);
              console.log(myConnection.toUserID);
              if (!(myConnection.fromUserID.toString() === userID.toString())){
                blockUsers.current.push(myConnection.fromUserID)
              }
              else{
                blockUsers.current.push(myConnection.toUserID)
              }
            }
            else if (!(friends.current.some(item => item.id === myConnection.id))){
              if (myConnection.fromUserID.toString() === userID.toString()){
                friends.current.push({id: myConnection.id, toUserID : myConnection.toUserID, email: myConnection.toUser.email, username: myConnection.toUser.attributes.username})
              }
              else if (myConnection.toUserID.toString() === userID.toString()){
                friends.current.push({id: myConnection.id, toUserID : myConnection.fromUserID, email: myConnection.fromUser.email, username: myConnection.fromUser.attributes.username})
              }
            }
          }
          setConnections(result[0] || []); // ✅ Ensure it's an array
          console.log(friends)
        },
        (error) => {
          console.error("❌ Error fetching friends list:", error);
          setIsLoaded(true);
          setError(error);
          alert("Error fetching friends list! Check console for details.");
        }
      );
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
        setPosts(posts.filter(post => post.id !== postToDelete));
        console.log(`Post ${postToDelete} deleted successfully`);
        setAlertMessage("Post deleted successfully");
        setAlertSeverity("success");
        setAlertOpen(true);
      } else {
        console.error(`Failed to delete post ${postToDelete}:`, response.status);
        setAlertMessage("Failed to delete post");
        setAlertSeverity("error");
        setAlertOpen(true);
      }
    } catch (error) {
      console.error("Error deleting post:", error);
      setAlertMessage("Error deleting post");
      setAlertSeverity("error");
      setAlertOpen(true);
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

  // Function to create a post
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
      
      const communityId = communityData ? communityData.id : null;

      const postData = {
        authorID: userID,
        content: newPostContent,
        attributes: {
          topic: topicName,
          communityId: communityId,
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
        const responseData = await response.json();
        console.log('Post created successfully, API response:', responseData);

        setNewPostContent("");

        loadPosts();
        setAlertMessage("Post created successfully");
        setAlertSeverity("success");
        setAlertOpen(true);
      } else {
        const errorText = await response.text();
        console.error('Failed to create post:', response.status, errorText);
        setAlertMessage("Failed to create post");
        setAlertSeverity("error");
        setAlertOpen(true);
      }
    } catch (error) {
      console.error('Error creating post:', error);
      setAlertMessage("Error creating post");
      setAlertSeverity("error");
      setAlertOpen(true);
    } finally {
      setLoading(false);
    }
  };

  // Unified loadPosts function with blocking functionality
  const loadPosts = async () => {
    try {
      setLoading(true);
      
      if (!communityData || !communityData.id) {
        console.log('No community data available, skipping post fetch');
        setLoading(false);
        return;
      }
      
      const communityId = communityData.id;
      console.log(`Fetching posts for community ID: ${communityId}`);
      
      const token = sessionStorage.getItem("token");
      const apiUrl = `https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts`;
      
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
        
        const flatData = Array.isArray(data[0]) ? data[0] : data;
        
        const topicPosts = flatData.filter(post => {
          if (post.attributes?.type === "community") {
            return false;
          }
          
          return post.attributes && 
                post.attributes.communityId === communityId;
        });
        
        console.log(`Found ${topicPosts.length} posts for community ID ${communityId}:`, topicPosts);

        let unblockedPosts = [];
        for (let index = 0; index < topicPosts.length; index++) {
          console.log(blockUsers);
          let post = topicPosts[index];
          if (!blockUsers.current.includes(post.authorID)){
            unblockedPosts.push(post);
          }
        }

        setPosts(unblockedPosts);
      } else {
        console.error('Failed to fetch posts:', response.status, response.statusText);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  // Load posts when component mounts
  useEffect(() => {
    if (communityData) {
      loadPosts();
    }
  }, [communityData]);

  // Handle selection of user for share
  const handleSelect = (index) => {
    setSelectedIndex(() => index);
    if(!(friends.current[index].toUserID === userID)){
      setSelectedUserID(() => (friends.current[index]).toUserID);
    }
    else{
      setSelectedUserID(() => (friends.current[index]).fromUserID);
    }
  };

  // Handle sharing with selected friend
  const handleShare = (toUserID, link) => {
    const payload = {
      fromUserID: parseInt(sessionStorage.getItem("user")),
      toUserID: selectedUserID,
      message: link,
    };

    console.log(payload);
    // socket.emit is used to send events from the client to the server.
    // it's used to send a message to the server when a user wants to send a chat message.
    socket.emit("/chat/send", payload);
  };

  // Handle blocking a user
  const handleBlock = (id) => {
    for (let i = 0; i < connections.length; i++) {
      let myConnection = connections[i];
      console.log(myConnection);
      if ((myConnection.fromUserID.toString() === id.toString()) && (myConnection.toUserID.toString() === userID.toString())){
        updateConnection(myConnection.id, "blocked");
      }
      else if ((myConnection.fromUserID.toString() === userID.toString()) && (myConnection.toUserID.toString() === id.toString())){
        updateConnection(myConnection.id, "blocked");
      }
    }
  };

  // Function to update connection status (for blocking/unblocking)
  const updateConnection = (id, status) => {
    console.log(`Updating User ID: ${id}, Status: ${status}`);

    let confirmMessage;
    switch (status) {
      case "active":
        confirmMessage = "Do you want to unblock this friend?";
        break;
      case "rejected":
        confirmMessage = "Are you sure you want to reject this request?";
        break;
      case "blocked":
        confirmMessage = "Are you sure you want to block this user?";
        break;
      default:
        confirmMessage = "Confirm action?";
    }

    if (!window.confirm(confirmMessage)) {
      return;
    }

    fetch(process.env.REACT_APP_API_PATH + "/connections/" + id, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({
        attributes: { status: status, type: "friend", blocking: userToBlock},
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("PATCH response:", data);
        console.log("Blocked User ID (from response):", data.toUser?.id);

        //get existing array of blocked users from local storage or make a new empty one - see use state
        let updatedBlockedUsers = [...blockedUsers];
        const toUserId = data.toUser?.id; //get the user we are blocking from data

        if (status === "blocked") { //when user gets blocked add to blocked list if not on already
          if (!updatedBlockedUsers.includes(toUserId)) {
            updatedBlockedUsers.push(toUserId);
          }
        } else if (status === "active") { //when user gets unblocked remove from blocked list (create new list without them on it)
          updatedBlockedUsers = updatedBlockedUsers.filter((userId) => userId !== toUserId);
        }
        localStorage.setItem("blockedUsers", JSON.stringify(updatedBlockedUsers));
        setBlockedUsers(updatedBlockedUsers); //updates state and triggers useEffect log changes

        alert("Friend status updated!");
        loadFriends();
      })
      .catch(() => alert("Error updating friend request!"));
  };

  // Community Post Form Component - for creating new posts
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
      
      // If user is not logged in, redirect to login page
      if (!sessionStorage.getItem("token")) {
        redirectToLogin();
        return;
      }
      
      if (!postText.trim() && !imageURL) return;
      
      const communityId = communityData ? communityData.id : null;
      
      fetch(process.env.REACT_APP_API_PATH + "/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + sessionStorage.getItem("token"),
        },
        body: JSON.stringify({
          authorID: sessionStorage.getItem("user"),
          content: postText,
          attributes: {
            topic: topicName,
            communityId: communityId,
            image: imageURL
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
            setPostText("");
            setImage(null);
            setImageURL("");
          },
          (error) => {
            console.error("Error creating post:", error);
            setAlertMessage("Failed to create post");
            setAlertSeverity("error");
            setAlertOpen(true);
          }
        );
    };
    
    return (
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
                      {parseInt(sessionStorage.getItem("user")) !== post.authorID && (
                        <span 
                          className={styles.postAuthor} 
                          onClick={() => {
                            setUserToBlockID(post.authorID);
                            setBlockModal(true); 
                            setUserToBlock(post.author && post.author.attributes && post.author.attributes.additionalProp1 &&
                              post.author.attributes.additionalProp1.username ?
                              post.author.attributes.additionalProp1.username :
                              (post.author && post.author.email ? post.author.email : `User ${post.authorID || "unknown"}`));
                          }}
                        >
                          {post.author && post.author.attributes && post.author.attributes.additionalProp1 && 
                          post.author.attributes.additionalProp1.username ? 
                            post.author.attributes.additionalProp1.username : 
                            (post.author && post.author.email ? post.author.email : `User ${post.authorID || "unknown"}`)}
                        </span>
                      )}
                      {parseInt(sessionStorage.getItem("user")) === post.authorID && (
                        <span className={styles.postAuthor}>
                          {post.author && post.author.attributes && post.author.attributes.additionalProp1 &&
                          post.author.attributes.additionalProp1.username ?
                            post.author.attributes.additionalProp1.username :
                            (post.author && post.author.email ? post.author.email : `User ${post.authorID || "unknown"}`)}
                        </span>
                      )}
                      <div>
                        <button
                          className={styles.shareButton}
                          onClick={() => {
                            setShareModalVis(() => !shareModal); 
                            console.log(shareModal); 
                            loadFriends();
                          }}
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
                        )}
                      </div>
                    </div>
                    <div className={styles.postContent}>
                      <Box sx={{display: "flex", flexDirection: "column"}}>
                        {post.attributes && post.attributes.image && (
                          <img 
                            src={post.attributes.image} 
                            className={styles.renderImages}
                            alt="Post content"
                          />
                        )}
                        <Box sx={{backgroundColor: "#e8e8e8", padding: "10px 20px", borderRadius: "10px", boxShadow: "0vmin 0.5vmin 1vmin #c9c7c7", textAlign: "left"}}>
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

      {/* Share Modal */}
      {shareModal && (
        <Box sx={{top: 0, left: 0, position: "fixed", zIndex: "2000", height: "100%", width: "100%", backgroundColor: "rgba(0, 0, 0, 0.5)"}}>
          <Box sx={{
            top: "25%",
            left: "33%",
            position: "fixed",
            zIndex: "2000",
            height: "50%",
            width: "50%",
            backgroundColor: "white",
            borderRadius: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column"
          }}>
            <CloseIcon 
              sx={{position: "absolute", left: "20px", top: "20px", cursor: "pointer"}} 
              onClick={(e) => { 
                e.stopPropagation(); 
                setShareModalVis(false); 
              }}
            />
            <div className={styles.modalHeader}>Share</div>
            <div className={styles.menuContainer}>
              {friends.current.map((connect, index) => (
                <button
                  key={index}
                  className={`${styles.menuItem} ${selectedIndex === index ? styles.menuItemSelected : ""}`}
                  onClick={() => handleSelect(index)}
                >
                  <p className={styles.iconName}>{connect.email}</p>
                </button>
              ))}
            </div>
            <button
              className={styles.shareButton}
              style={{marginTop: "20px", marginBottom: "20px", height: "40px", width: "100px", fontSize: "3vmin"}}
              onClick={() => {
                setShareModalVis(() => !shareModal);
                handleShare(selectedIndex, window.location.href);
                console.log(selectedUserID);
              }}
            >
              Send
            </button>
          </Box>
        </Box>
      )}

      {/* Block User Modal */}
      {blockModal && (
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
            <CloseIcon 
              sx={{position: "absolute", left: "20px", top: "20px", cursor: "pointer"}} 
              onClick={(e) => { 
                e.stopPropagation(); 
                setBlockModal(false); 
              }}
            />
            <div className={styles.modalHeader}>Block</div>
            <p>Are you sure you want to block {userToBlock}?</p>
            <button
              className={styles.shareButton}
              style={{marginTop: "50px", height: "40px", width: "100px", fontSize: "3vmin"}}
              onClick={() => {
                setBlockModal(() => !blockModal);
                console.log(selectedUserID);
                handleBlock(userToBlockID);
              }}
            >
              Block
            </button>
          </Box>
        </Box>
      )}
    </div>
  );
};

export default TopicPage;