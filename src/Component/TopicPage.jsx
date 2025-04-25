import React, { useState, useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import { 
  Button, 
  Snackbar, 
  Alert, 
  Paper, 
  Container, 
  Chip, 
  Fab, 
  useTheme, 
  useMediaQuery,
  Tooltip,
  Backdrop,
  CircularProgress,
  Grid,
  TextField,
  Avatar,
  Box,
  Typography, 
  Fade,
  Divider,
  Collapse
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import styles from "../pages/community_page/topic.module.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import DeleteButton from "./DeleteButton";
import DeleteCancel from "./DeleteCancel";
import DeleteConfirm from "./DeleteConfirm";
import guidestyles from "./styleguide.module.css";
import defaultProfile from "./images/defaultProfile.jpg";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { socket } from "../App";
import CloseIcon from '@mui/icons-material/Close';
import DropdownButton from "./DropdownButton";
import infoIcon from "../assets/info.png";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import InsertPhotoIcon from "@mui/icons-material/InsertPhoto";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import CommunityIcon from "./images/communityIcon.png";

// Import post components from original version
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
  const [sidebarOffset, setSidebarOffset] = useState("250px");

  // Follow feature state
  const [isFollowed, setIsFollowed] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertSeverity, setAlertSeverity] = useState("success");
  const [openCreatePost, setOpenCreatePost] = useState(false);
  
  const token = sessionStorage.getItem("token");
  const userID = sessionStorage.getItem("user");
  const isLoggedIn = !!token && !!userID;
  
  // User refs for friends and blocked users
  const blockUsers = useRef([]);
  const friends = useRef([]);

  // Theme breakpoints for responsive design
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));


  const [is4k, setIs4k] = useState(window.innerHeight >= 777)
  const [isPhone, setIsPhone] = useState(window.innerWidth < 878)
  const [isSmall, setIsSmall] = useState(window.innerWidth < 760)
  const [sideBar, setSideBar] = useState(window.innerWidth < 1024)
  const [bottomBar, setBottomBar] = useState (window.innerWidth <= 424)


  const handleOpenCreate = () => {
    setOpenCreatePost(() => !openCreatePost);
  }

  useEffect(() => {
    console.log("resize")
    const handleResize = () => {
      const currentWidth = window.innerWidth;
      const currentHeight = window.innerHeight;
      setIsPhone(currentWidth < 878);
      setIsSmall(currentWidth < 760);
      setSideBar(currentWidth < 1024);
      setBottomBar(currentWidth <= 424);
      setIs4k(currentHeight >= 777);
      //setSideBar(currentWidth < 425);
      //setSidebarVisible(currentWidth < 425)
    };

    window.addEventListener("resize", handleResize);
    // Run once on mount to catch any late render mismatches
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);



  // Format topic name for display
  const formattedTopicName = topicName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
    
  const redirectToLogin = () => {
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
    slidesToShow: friends.current.length > 3 ? 3 : friends.current.length,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: Math.min(3, friends.current.length) } },
      { breakpoint: 768, settings: { slidesToShow: Math.min(2, friends.current.length) } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  // variable for userToken to check authorization
  const userToken = sessionStorage.getItem("token");

  // Load friend list on component mount
  useEffect(() => {
    const handleResize = () => {
      setSidebarOffset(window.innerWidth > 1023 ? "250px" : "0px");
    };
    
    window.addEventListener('resize', handleResize);
    handleResize(); // Initialize on mount
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);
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
  
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (token && userID) {
        try {
          const response = await fetch(
            `${process.env.REACT_APP_API_PATH}/users/${userID}`,
            {
              method: "get",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
            }
          );
          
          const result = await response.json();
          
          if (result && result.attributes && result.attributes.picture) {
            const userPicture = result.attributes.picture.trim() 
              ? result.attributes.picture 
              : defaultProfile;
              
            // Store in sessionStorage for consistent usage across components
            sessionStorage.setItem("profilePicture", userPicture);
          } else {
            // Set default if no picture found
            sessionStorage.setItem("profilePicture", defaultProfile);
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
          sessionStorage.setItem("profilePicture", defaultProfile);
        }
      }
    };
    
    fetchUserProfile();
  }, [token, userID]);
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
              //console.log(myConnection.fromUserID);
              //console.log(myConnection.toUserID);
              if (!(myConnection.fromUserID.toString() === userID.toString())){
                blockUsers.current.push(myConnection.fromUserID)
              }
              else{
                blockUsers.current.push(myConnection.toUserID)
              }
            }
            else if (!(friends.current.some(item => item.id === myConnection.id))){
              if (myConnection.fromUserID.toString() === userID.toString()){
                friends.current.push({id: myConnection.id, toUserID : myConnection.toUserID, email: myConnection.toUser.email, username: myConnection.toUser.attributes.username || "Unknown User"})
              }
              else if (myConnection.toUserID.toString() === userID.toString()){
                friends.current.push({id: myConnection.id, toUserID : myConnection.fromUserID, email: myConnection.fromUser.email, username: myConnection.fromUser.attributes.username || "Unknown User"})
              }
            }
          }
          setConnections(result[0] || []); // ✅ Ensure it's an array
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
          //console.log(blockUsers);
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

    //console.log(payload);
    // socket.emit is used to send events from the client to the server.
    // it's used to send a message to the server when a user wants to send a chat message.
    socket.emit("/chat/send", payload);
  };

  // Handle blocking a user
  const handleBlock = (id) => {
    for (let i = 0; i < connections.length; i++) {
      let myConnection = connections[i];
      //console.log(myConnection);
      if ((myConnection.fromUserID.toString() === id.toString()) && (myConnection.toUserID.toString() === userID.toString())){
        updateConnection(myConnection.id, "blocked");
      }
      else if ((myConnection.fromUserID.toString() === userID.toString()) && (myConnection.toUserID.toString() === id.toString())){
        updateConnection(myConnection.id, "blocked");
      }
    }
  };
  const [tags, setTags] = useState([]);
const [privacy, setPrivacy] = useState("Public");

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
    const [tags, setTags] = useState([]);
    //const [privacy, setPrivacy] = useState("Public"); //state to track dropdown selection
    const [errorMessage, setErrorMessage] = useState(false);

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
    
    const submitHandler = (e) => {
      e.preventDefault();
      
      if (!sessionStorage.getItem("token")) {
        redirectToLogin();
        return;
      }
      
      if (!postText.trim() && !imageURL) return;
      
      const communityId = communityData ? communityData.id : null;
      
      const postPayload = {
        authorID: sessionStorage.getItem("user"),
        content: postText,
        attributes: {
          topic: topicName,
          communityId: communityId,
          image: imageURL,
          tags: tags.filter(tag => tag.trim() !== ""),
          isPrivate: privacy === "Private"
        },
      }
      console.log("Submitting post with payload:", postPayload);

      fetch(process.env.REACT_APP_API_PATH + "/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + sessionStorage.getItem("token"),
        },
        body: JSON.stringify(postPayload),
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
            setTags([]);
          },
          (error) => {
            console.error("Error creating post:", error);
            setAlertMessage("Failed to create post");
            setAlertSeverity("error");
            setAlertOpen(true);
          }
        );
    };


    //const [privacy, setPrivacy] = useState("Public"); //state to track dropdwon selection

    const [inlineVisible, setInlineVisible] = useState(false); //state to track image inline info

    
    // Updated modern UI for the post form
    return (
      <Paper 
  elevation={0} // Change from 3 to 0 to remove default shadow
  sx={{
    background: "linear-gradient(135deg, #323454)",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
    marginBottom: "24px",
    border: "none",
    outline: "none",
    overflow: "hidden" // This ensures nothing spills outside
  }}
>
        <div className={styles.postSection}>
          <Box sx={{
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center', 
            marginBottom: '20px'
          }}>
            <Typography 
              variant="h6" 
              sx={{
                marginBottom: '16px',
                color: "#e0e0e0",
                fontWeight: 600,
                fontSize: "1.25rem"
              }}
            >
              Create Post
            </Typography>
    
            <Box
              sx={{
                border: '2px dashed rgba(187, 134, 252, 0.3)',
                padding: '20px',
                borderRadius: '12px',
                textAlign: 'center',
                width: '100%',
                cursor: sessionStorage.getItem("token") ? 'pointer' : 'not-allowed',
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                opacity: sessionStorage.getItem("token") ? 1 : 0.7,
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  borderColor: "rgba(187, 134, 252, 0.5)"
                }
              }}
            >
              {imageURL && (
                <Box sx={{
                  marginBottom: '12px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}>
                  <img 
                    src={imageURL} 
                    alt="Uploaded preview" 
                    style={{
                      maxWidth: '100%', 
                      maxHeight: '200px',
                      objectFit: 'contain'
                    }}
                  />
                </Box>
              )}
    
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
                    pointerEvents: sessionStorage.getItem("token") ? 'auto' : 'none',
                    borderColor: "#bb86fc",
                    color: "#bb86fc",
                    borderRadius: "24px",
                    textTransform: "none",
                    padding: "8px 16px",
                    "&:hover": {
                      borderColor: "#bb86fc",
                      backgroundColor: "rgba(187, 134, 252, 0.08)"
                    }
                  }}
                  disabled={!sessionStorage.getItem("token")}
                  startIcon={<CameraAltIcon />}
                >
                  Select Image
                </Button>
              </label>
              
            </Box>
          </Box>

          <div onMouseEnter={() => setInlineVisible(true)}
               onMouseLeave={() => setInlineVisible(false)}
               style={{ position: 'relative' }}>
          {inlineVisible && (
              <div className={styles.popup}>
                   The following image types are supported: png, jpg, jpeg.
              </div>)}
          <button
                style={{backgroundColor: "transparent", height: "4vh", width: "2vw"}}
                className={styles.popupTrigger}
                >
                <img style={{height: "4vh", width: "2vw"}} src={infoIcon}/>
          </button>
          </div>

          <Fade in={errorMessage} timeout={500}>
            <Box sx={{
              backgroundColor: "#cf6679",
              fontSize: "0.875rem",
              display: "inline-block",
              padding: "8px 16px",
              borderRadius: "8px",
              marginTop: "12px",
              position: "relative",
              fontFamily: "Fira Code, serif",
              transition: "ease-in-out",
              boxShadow: "0 4px 8px rgba(207, 102, 121, 0.4)"
            }}>
              <p style={{color: "white", margin: 0}}>File size exceeds 1MB. Please upload a smaller image.</p>
            </Box>
          </Fade>
    
          <TextField
            multiline
            rows={4}
            placeholder={sessionStorage.getItem("token") ?
                `Share something about ${formattedTopicName}...` :
                `Sign in to post about ${formattedTopicName}...`}
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            disabled={!sessionStorage.getItem("token")}
            fullWidth
            variant="outlined"
            sx={{
              marginBottom: '16px',
              "& .MuiOutlinedInput-root": {
                color: "#e0e0e0",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                borderRadius: "12px",
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "rgba(187, 134, 252, 0.5)"
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#bb86fc"
                }
              }
            }}
          />
    
          {/* Add tag input */}
          <TextField
            placeholder="Add tags (comma separated)"
            value={tags.join(',')}
            onChange={(e) => setTags(e.target.value.split(',').map(t => t.trim()))}
            disabled={!sessionStorage.getItem("token")}
            fullWidth
            variant="outlined"
            sx={{
              marginBottom: '16px',
              "& .MuiOutlinedInput-root": {
                color: "#e0e0e0",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                borderRadius: "12px",
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "rgba(187, 134, 252, 0.5)"
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#bb86fc"
                }
              }
            }}
          />
          
          <Box sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <DropdownButton 
              onSelect={(visibility) => {
                console.log("Selected visibility: ", visibility);
                setPrivacy(visibility);
              }}
            />
            
            <Button
              variant="contained"
              onClick={submitHandler}
              disabled={sessionStorage.getItem("token") ? (loading || (!postText.trim() && !imageURL)) : true}
              sx={{
                backgroundColor: "#bb86fc",
                color: "#000",
                borderRadius: "24px",
                padding: "10px 24px",
                fontWeight: 500,
                textTransform: "none",
                boxShadow: "0 4px 10px rgba(187, 134, 252, 0.4)",
                "&:hover": {
                  backgroundColor: "#9a66db",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 14px rgba(187, 134, 252, 0.5)",
                },
                "&:disabled": {
                  backgroundColor: "rgba(255, 255, 255, 0.12)",
                  color: "rgba(255, 255, 255, 0.3)"
                },
                transition: "all 0.3s ease"
              }}
            >
              {!sessionStorage.getItem("token") ? 'Sign in to Post' : (loading ? 'Posting...' : 'Post')}
            </Button>
          </Box>
          
          {/* Display tag previews */}
          {tags.length > 0 && tags[0] !== "" && (
            <Box sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '16px'
            }}>
              {tags.map((tag, index) => (
                tag.trim() !== "" && (
                  <Chip
                    key={index}
                    label={`#${tag}`}
                    size="small"
                    sx={{
                      backgroundColor: "rgba(187, 134, 252, 0.2)",
                      color: "#bb86fc",
                      borderRadius: "16px",
                      fontSize: "0.75rem"
                    }}
                  />
                )
              ))}
            </Box>
          )}
        </div>
      </Paper>
    );
  };

  return (
    <div className={styles.content} style={{minHeight: "100vh", display: "flex", flexDirection: "column",transition: "none", width: sideBar ? "" : (is4k ? "calc(100% - 300px)" : "" ), left: sideBar ? "" : (is4k ? "300px" : "")}}>
      <header 
  className={styles["top-app-bar"]}
  style={{
    background: "linear-gradient(135deg, #3a3d5d, #2c2e45)",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
    display: "flex",
    position: "sticky",
    top: 0,
    zIndex: 10,
    backdropFilter: "blur(10px)",
    width: "100%",
    paddingLeft: isSmall ? "24px" : (sideBar ? "100px" : "24px")
  }}
>
  <div style={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: !is4k ? (sideBar ? 'center': 'center') : "space-between" , flexDirection: isSmall ? "column" : "row" , gap: "20px"}}>

    <div className = {styles.buttonBox}>
    {/* Left side - Back button, Name, and Description */}
    <div className={styles["leading-trailing"]}>
      <Link to="/community">
        <IconButton
            color="default"
            size= {isSmall ? "small" : "large"}
            sx={{
              color: "#e0e0e0",
              background: "rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(5px)",
              '&:hover': {
                backgroundColor: 'rgba(187, 134, 252, 0.15)',
                transform: 'scale(1.05)'
              },
              transition: 'all 0.3s ease'
            }}
        >
          <img src={CommunityIcon}/>
        </IconButton>
      </Link>
    </div>

      {isSmall && (
    <div style={{ display: 'flex', gap: '12px' }}>
      <Button
          variant="contained"
          onClick={handleFollowToggle}
          size= {isSmall ? "small" : "large"} // This is already set to large, but we'll add custom sizing below
          sx={{
            backgroundColor: isFollowed ? "#cf6679" : "#5BFE63",
            color: isFollowed ? "white" : "black",
            display: "flex",
            justifyContent: "center",
            borderRadius: "24px",
            padding: isSmall ? "0px 0px" : "12px 20px", // Increased from "10px 24px"
            fontWeight: 600,
            gap: "5px",
            fontSize: "1.1rem", // Increased from "1rem"
            textTransform: "none",
            boxShadow: isFollowed
                ? "0 4px 10px rgba(207, 102, 121, 0.4)"
                : "0 4px 10px rgba(91, 254, 99, 0.4)",
            "&:hover": {
              backgroundColor: isFollowed ? "#b0003a" : "#4ACD50",
              transform: "translateY(-2px)",
              boxShadow: isFollowed
                  ? "0 6px 14px rgba(207, 102, 121, 0.5)"
                  : "0 6px 14px rgba(91, 254, 99, 0.5)",
            },
            transition: "all 0.3s ease"
          }}
          // Made icon larger
      >
        {isFollowed ? <FavoriteIcon fontSize="large" /> : <FavoriteBorderIcon fontSize="large" />}
        {!isPhone ? (isFollowed ? "Unfollow" : "Follow") : ""}
      </Button>

      {isLoggedIn && isCreator && (
          <Button
              variant="outlined"
              onClick={handleEditCommunity}
              size= {isSmall ? "small" : "large"}
              sx={{
                borderRadius: "24px",
                padding: isSmall ? "0px 0px" : "10px 24px",
                borderColor: "#bb86fc",
                color: "#bb86fc",
                textTransform: "none",
                fontWeight: 600,
                fontSize: "1rem",
                "&:hover": {
                  borderColor: "#bb86fc",
                  backgroundColor: "rgba(187, 134, 252, 0.08)",
                  transform: "translateY(-2px)"
                },
                transition: "all 0.3s ease"
              }}
          >
            <EditIcon />
            {!isPhone ? "Edit" : ""}
          </Button>
      )}
    </div>
        )}
    </div>

    <div style={{ display: 'flex', gap: '8px', alignItems: 'center'}}>

      <div>
        <h1 
          className={styles.headline}
          style={{
            color: "#ffffff",
            fontWeight: 600,
            fontSize: isMobile? "6vmin" : "",
            margin: 0,
            marginTop: '10px'
          }}
        >
          {/* Community name logic */}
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
        
        <Typography 
          variant="h6" 
          style={{
            color: "#ffffff",
            fontWeight: 400,
            fontSize: isMobile? "3.5vmin" : "1.1rem",
            marginTop: '4px'
          }}
        >
          {communityDescription}
        </Typography>
      </div>
    </div>

    {!isSmall && (
        <div style={{ display: 'flex', gap: '12px', order: isSmall ? 2 : 3 }}>
          <Button
              variant="contained"
              onClick={handleFollowToggle}
              size="large" // This is already set to large, but we'll add custom sizing below
              sx={{
                backgroundColor: isFollowed ? "#cf6679" : "#5BFE63",
                color: isFollowed ? "white" : "black",
                display: "flex",
                justifyContent: "center",
                borderRadius: "24px",
                padding: "12px 20px", // Increased from "10px 24px"
                fontWeight: 600,
                gap: "5px",
                fontSize: "1.1rem", // Increased from "1rem"
                textTransform: "none",
                boxShadow: isFollowed
                    ? "0 4px 10px rgba(207, 102, 121, 0.4)"
                    : "0 4px 10px rgba(91, 254, 99, 0.4)",
                "&:hover": {
                  backgroundColor: isFollowed ? "#b0003a" : "#4ACD50",
                  transform: "translateY(-2px)",
                  boxShadow: isFollowed
                      ? "0 6px 14px rgba(207, 102, 121, 0.5)"
                      : "0 6px 14px rgba(91, 254, 99, 0.5)",
                },
                transition: "all 0.3s ease"
              }}
              // Made icon larger
          >
            {isFollowed ? <FavoriteIcon fontSize="large" /> : <FavoriteBorderIcon fontSize="large" />}
            {!isPhone ? (isFollowed ? "Unfollow" : "Follow") : ""}
          </Button>

          {isLoggedIn && isCreator && (
              <Button
                  variant="outlined"
                  onClick={handleEditCommunity}
                  size="large"
                  sx={{
                    borderRadius: "24px",
                    padding: "10px 24px",
                    borderColor: "#bb86fc",
                    color: "#bb86fc",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "1rem",
                    "&:hover": {
                      borderColor: "#bb86fc",
                      backgroundColor: "rgba(187, 134, 252, 0.08)",
                      transform: "translateY(-2px)"
                    },
                    transition: "all 0.3s ease"
                  }}
              >
                <EditIcon/>
                {!isPhone ? "Edit" : ""}
              </Button>
          )}
        </div>
    )}

  </div>
</header>
        
      
      <main className={styles.home} style={{ 
      maxWidth: "1200px", 
      margin: "0 auto", 
      padding: "5px",
      flex: 1,
      display: "flex",
      flexDirection: "column",
      overflowX: "hidden"
    }}>
        

        

        <section 
          className={styles.section}
          style={{
            background: "transparent",
            marginBottom: "70px",
            overflow: "auto", 
            flex: 1,
            width: sideBar ? "100%" : ""
          }}
        >
          <div 
            className={styles["title-header"]}
            style={{
              padding: "0 0 16px 0",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              marginBottom: "24px"
            }}
          >
            <h2 
              className={styles.title}
              style={{
                color: "#1c1c1c",
                fontSize: "1.5rem",
                fontWeight: 600,
                marginTop: bottomBar ? '40px' : "0",
                marginLeft: bottomBar ? '20px' : "0"
              }}
            >
              Posts
            </h2>
          </div>
          
          {/* Use PostingList component with loading state */}
          {loading ? (
            <Box sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '48px 0'
            }}>
              <CircularProgress sx={{ color: '#bb86fc' }} />
            </Box>
          ) : (
            <PostingList
              connections={connections}
              posts={posts}
              error={error}
              isLoaded={isLoaded}
              type="postlist"
              loadPosts={loadPosts}
              onShare={(post) => {
                setShareModalVis(true);
                loadFriends();
              }}
              onBlock={(userId, username) => {
                setUserToBlockID(userId);
                setUserToBlock(username);
                setBlockModal(true);
              }}
              onDelete={handleDeletePost}
            />
          )}
        </section>
      </main>
      
      {/* Fixed Create Post section at bottom */}
      {!bottomBar && (
<div style={{
  position: "fixed",
  bottom: 0,
  left: !sideBar ? (is4k ? "300px" : "250px") : "0",
  background: "linear-gradient(135deg, #3a3d5d, #2c2e45)",
  borderTop: "1px solid rgba(255,255,255,0.1)",
  zIndex: 10,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: sideBar ? "100%" : (is4k? "calc(100% - 300px)" : "calc(100% - 250px)"),
  padding: "5px 30px",
  flexDirection: "column",
}}>
  <Box sx={{
    display: 'flex',
    alignItems: 'center',
    position: "relative",
    gap: '15px',
    justifyContent: "center",
    padding: '12px 0',
    width: "100%",
  }}>
    <Avatar 
      src={sessionStorage.getItem("profilePicture") || defaultProfile} 
      alt="User" 
      sx={{ width: 100, height: 100}}
    />
    
    <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
  <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
    <TextField
      placeholder={`Share something about ${formattedTopicName}...`}
      value={newPostContent}
      onChange={(e) => setNewPostContent(e.target.value)}
      disabled={!isLoggedIn}
      fullWidth
      variant="outlined"
      size="small"
      InputProps={{
        sx: {
          borderRadius: "24px",
          backgroundColor: "rgba(255,255,255,0.05)",
          color: "#e0e0e0",
          padding: "4px 16px",
          width: "100%",
        }
      }}
    />
    
    {/* Visibility Toggle - Moved here */}
    <DropdownButton 
      onSelect={(visibility) => {
        setPrivacy(visibility);
      }}
    />
  </Box>
  
  {/* Hidden fields that expand when clicking in the textfield */}
  <Collapse in={newPostContent.length > 0 || image !== null}>
    <Box sx={{ 
      display: 'flex', 
      gap: '12px',
      pt: 1,
      justifyContent: 'space-between'
    }}>
      {/* Tag input */}
      <TextField
        placeholder="Add tags (comma separated)"
        value={tags ? tags.join(',') : ''}
        onChange={(e) => setTags(e.target.value.split(',').map(t => t.trim()))}
        disabled={!isLoggedIn}
        size="small"
        sx={{
          flex: 1,
          "& .MuiOutlinedInput-root": {
            color: "#e0e0e0",
            backgroundColor: "rgba(255,255,255,0.05)",
            borderRadius: "12px",
            fontSize: "0.8rem",
            height: "36px"
          }
        }}
      />
    </Box>
  </Collapse>
</Box>
    
    <input
      type="file"
      accept="image/*"
      style={{ display: 'none' }}
      onChange={handleImageUpload}
      id="imageUpload"
    />
    
    <IconButton 
      onClick={() => document.getElementById('imageUpload').click()}
      disabled={!isLoggedIn}
      sx={{ 
        color: "#bb86fc",
        backgroundColor: "rgba(187, 134, 252, 0.1)",
        '&:hover': {
          backgroundColor: "rgba(187, 134, 252, 0.2)"
        },
        '&.Mui-disabled': {
          color: "rgba(255,255,255,0.3)"
        }
      }}
    >
      <InsertPhotoIcon />
    </IconButton>
    
    <Button
      variant="contained"
      onClick={(e) => {
        e.preventDefault();
        
        if (!isLoggedIn) {
          redirectToLogin();
          return;
        }
        
        if (!newPostContent.trim() && !image) return;
        
        const communityId = communityData ? communityData.id : null;
        
        const postPayload = {
          authorID: userID,
          content: newPostContent,
          attributes: {
            topic: topicName,
            communityId: communityId,
            image: image,
            tags: tags ? tags.filter(tag => tag.trim() !== "") : [],
            isPrivate: privacy === "Private"
          }
        };
        
        fetch(process.env.REACT_APP_API_PATH + "/posts", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
          body: JSON.stringify(postPayload),
        })
          .then((res) => res.json())
          .then(
            () => {
              loadPosts();
              setAlertMessage("Post created successfully");
              setAlertSeverity("success");
              setAlertOpen(true);
              setNewPostContent("");
              setImage(null);
              setTags([]);
            },
            (error) => {
              console.error("Error creating post:", error);
              setAlertMessage("Failed to create post");
              setAlertSeverity("error");
              setAlertOpen(true);
            }
          );
      }}
      disabled={!isLoggedIn || (!newPostContent.trim() && !image)}
      sx={{
        borderRadius: "24px",
        backgroundColor: "#bb86fc",
        color: "#000",
        '&:hover': {
          backgroundColor: "#9966cc"
        },
        '&.Mui-disabled': {
          backgroundColor: "rgba(255,255,255,0.12)",
          color: "rgba(255,255,255,0.3)"
        }
      }}
    >
      Post
    </Button>
  </Box>
  
  {/* Preview of image if uploaded */}
  <Collapse in={image !== null}>
    <Box sx={{
      mt: 2,
      display: 'flex',
      alignItems: 'center',
      gap: 2
    }}>
      <Box sx={{
        width: '200px',
        height: '200px',
        borderRadius: '8px',
        overflow: 'hidden',
        position: 'relative'
      }}>
        <img 
          src={image} 
          alt="Upload preview" 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
        <IconButton
          size="small"
          onClick={() => setImage(null)}
          sx={{
            position: 'absolute',
            top: 0,
            right: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            color: '#fff',
            padding: '2px',
            '&:hover': {
              backgroundColor: 'rgba(0,0,0,0.7)'
            }
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>
      
      {/* Tag chips */}
      {tags && tags.length > 0 && tags[0] !== "" && (
        <Box sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '4px'
        }}>
          {tags.map((tag, index) => (
            tag.trim() !== "" && (
              <Chip
                key={index}
                label={`#${tag}`}
                size="small"
                sx={{
                  backgroundColor: "rgba(187, 134, 252, 0.2)",
                  color: "#bb86fc",
                  borderRadius: "16px",
                  height: '24px',
                  fontSize: "0.7rem"
                }}
              />
            )
          ))}
        </Box>
      )}
    </Box>
  </Collapse>
</div>
      )}

      {bottomBar && (
          <div>

            <button style = {{display: bottomBar ? "flex" : "none"}} onClick = {handleOpenCreate} className = {openCreatePost ? styles.closedButton : styles.openButton}> + </button>

        <div style={{
        position: "fixed",
        bottom: "80px",
        left: sideBar? "0" : "250px",
        background: "linear-gradient(135deg, #3a3d5d, #2c2e45)",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        zIndex: 10,
        display: openCreatePost ? "flex" : "none",
        justifyContent: "center",
        alignItems: "center",
        width: sideBar? "100%" : "calc(100% - 250px)",
        padding: "5px 30px",
        flexDirection: "column"
      }}>
        <Box sx={{
        display: 'flex',
        alignItems: 'center',
        position: "relative",
        gap: '15px',
        justifyContent: "center",
        padding: '12px 0',
        width: "100%",
      }}>

<Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
  <Box sx={{ 
    display: 'flex', 
    gap: '10px', 
    alignItems: 'center',
    flexDirection: isSmall ? "column" : "row" 
  }}>
    <TextField
      placeholder={`Share`}
      value={newPostContent}
      onChange={(e) => setNewPostContent(e.target.value)}
      disabled={!isLoggedIn}
      fullWidth
      variant="outlined"
      size="small"
      InputProps={{
        sx: {
          borderRadius: "24px",
          backgroundColor: "rgba(255,255,255,0.05)",
          color: "#e0e0e0",
          padding: "4px 16px",
          width: "100%",
        }
      }}
    />
    
    {/* Visibility Toggle - Moved here */}
    <DropdownButton
      onSelect={(visibility) => {
        setPrivacy(visibility);
      }}
    />
  </Box>

  {/* Hidden fields that expand when clicking in the textfield */}
  <Collapse in={newPostContent.length > 0 || image !== null}>
    <Box sx={{
      display: 'flex',
      gap: '12px',
      pt: 1,
      justifyContent: 'space-between',
      flexDirection: "column"
    }}>
      {/* Tag input */}
      <TextField
        placeholder="Add tags (comma separated)"
        value={tags ? tags.join(',') : ''}
        onChange={(e) => setTags(e.target.value.split(',').map(t => t.trim()))}
        disabled={!isLoggedIn}
        size="small"
        sx={{
          flex: 1,
          "& .MuiOutlinedInput-root": {
            color: "#e0e0e0",
            backgroundColor: "rgba(255,255,255,0.05)",
            borderRadius: "12px",
            fontSize: "0.8rem",
            height: "36px"
          }
        }}
      />
    </Box>
  </Collapse>
</Box>

          <div style = {{display: "flex", flexDirection: "column", gap: "15px"}}>
        <input
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleImageUpload}
        id="imageUpload"
        />

        <IconButton
        onClick={() => document.getElementById('imageUpload').click()}
        disabled={!isLoggedIn}
        sx={{
        color: "#bb86fc",
        backgroundColor: "rgba(187, 134, 252, 0.1)",
        '&:hover': {
        backgroundColor: "rgba(187, 134, 252, 0.2)"
      },
        '&.Mui-disabled': {
        color: "rgba(255,255,255,0.3)"
      }
      }}
        >
        <InsertPhotoIcon />
        </IconButton>

        <Button
        variant="contained"
        onClick={(e) => {
        e.preventDefault();

        if (!isLoggedIn) {
        redirectToLogin();
        return;
      }

        if (!newPostContent.trim() && !image) return;

        const communityId = communityData ? communityData.id : null;

        const postPayload = {
        authorID: userID,
        content: newPostContent,
        attributes: {
        topic: topicName,
        communityId: communityId,
        image: image,
        tags: tags ? tags.filter(tag => tag.trim() !== "") : [],
        isPrivate: privacy === "Private"
      }
      };

        fetch(process.env.REACT_APP_API_PATH + "/posts", {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
        body: JSON.stringify(postPayload),
      })
        .then((res) => res.json())
        .then(
        () => {
        loadPosts();
        setAlertMessage("Post created successfully");
        setAlertSeverity("success");
        setAlertOpen(true);
        setNewPostContent("");
        setImage(null);
        setTags([]);
      },
        (error) => {
        console.error("Error creating post:", error);
        setAlertMessage("Failed to create post");
        setAlertSeverity("error");
        setAlertOpen(true);
      }
        );
      }}
        disabled={!isLoggedIn || (!newPostContent.trim() && !image)}
        sx={{
        borderRadius: "24px",
        backgroundColor: "#bb86fc",
        color: "#000",
        '&:hover': {
        backgroundColor: "#9966cc"
      },
        '&.Mui-disabled': {
        backgroundColor: "rgba(255,255,255,0.12)",
        color: "rgba(255,255,255,0.3)"
      }
      }}
        >
        Post
        </Button>
          </div>
        </Box>

        <Collapse in={image !== null}>
        <Box sx={{
        mt: 2,
        display: 'flex',
        alignItems: 'center',
        gap: 2
      }}>
        <Box sx={{
        width: '200px',
        height: '200px',
        borderRadius: '8px',
        overflow: 'hidden',
        position: 'relative'
      }}>
        <img
        src={image}
        alt="Upload preview"
        style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }}
        />
        <IconButton
        size="small"
        onClick={() => setImage(null)}
        sx={{
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        color: '#fff',
        padding: '2px',
        '&:hover': {
        backgroundColor: 'rgba(0,0,0,0.7)'
      }
      }}
        >
        <CloseIcon fontSize="small" />
        </IconButton>
        </Box>

      {/* Tag chips */}
      {tags && tags.length > 0 && tags[0] !== "" && (
        <Box sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '4px'
      }}>
      {tags.map((tag, index) => (
        tag.trim() !== "" && (
        <Chip
        key={index}
        label={`#${tag}`}
        size="small"
        sx={{
        backgroundColor: "rgba(187, 134, 252, 0.2)",
        color: "#bb86fc",
        borderRadius: "16px",
        height: '24px',
        fontSize: "0.7rem"
      }}
        />
        )
        ))}
        </Box>
        )}
        </Box>
        </Collapse>
        </div>
          </div>

      )}


      
      <Snackbar 
        open={alertOpen} 
        autoHideDuration={3000} 
        onClose={handleAlertClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{
          '& .MuiPaper-root': {
            borderRadius: '12px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
          }
        }}
      >
        <Alert 
          onClose={handleAlertClose} 
          severity={alertSeverity} 
          variant="filled"
          sx={{
            width: '100%',
            borderRadius: '12px',
            '&.MuiAlert-filledSuccess': {
              backgroundColor: '#03dac6',
              color: '#000'
            },
            '&.MuiAlert-filledError': {
              backgroundColor: '#cf6679',
            },
            '&.MuiAlert-filledInfo': {
              backgroundColor: '#bb86fc',
              color: '#000'
            }
          }}
        >
          {alertMessage}
        </Alert>
      </Snackbar>


      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <Backdrop
          open={showDeleteConfirm}
          sx={{
            color: '#fff',
            zIndex: (theme) => theme.zIndex.drawer + 1,
            backgroundColor: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(5px)'
          }}
        >
          <Paper 
            elevation={24}
            sx={{
              backgroundColor: '#323454',
              padding: '24px',
              borderRadius: '16px',
              maxWidth: '400px',
              textAlign: 'center',
              border: '1px solid rgba(255,255,255,0.05)',
              boxShadow: '0 12px 32px rgba(0,0,0,0.4)'
            }}
          >
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ color: '#e0e0e0', fontWeight: 600 }}
            >
              Confirm Deletion
            </Typography>
            <Typography 
              variant="body1" 
              sx={{ mb: 3, color: '#aaa' }}
            >
              Are you sure you want to delete this post? This action cannot be undone.
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
              <Button
                variant="contained"
                color="error"
                onClick={confirmDeletePost}
                disabled={loading}
                sx={{
                  backgroundColor: '#cf6679',
                  borderRadius: '24px',
                  padding: '8px 20px',
                  textTransform: 'none',
                  fontWeight: 500,
                  '&:hover': {
                    backgroundColor: '#b0003a',
                    transform: 'translateY(-2px)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                {loading ? 'Deleting...' : 'Delete'}
              </Button>
              <Button
                variant="outlined"
                onClick={cancelDeletePost}
                disabled={loading}
                sx={{
                  borderColor: 'rgba(255,255,255,0.3)',
                  color: '#e0e0e0',
                  borderRadius: '24px',
                  padding: '8px 20px',
                  textTransform: 'none',
                  '&:hover': {
                    borderColor: 'rgba(255,255,255,0.5)',
                    backgroundColor: 'rgba(255,255,255,0.05)'
                  }
                }}
              >
                Cancel
              </Button>
            </Box>
          </Paper>
        </Backdrop>
      )}
    </div>
  );
};

export default TopicPage;