import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import { Button, Snackbar, Alert } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import styles from "../pages/community_page/community.module.css";
import {Box, Typography} from "@mui/material";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import DeleteButton from "./DeleteButton";
import DeleteCancel from "./DeleteCancel";
import DeleteConfirm from "./DeleteConfirm";
import guidestyles from "./styleguide.module.css";
import defaultProfile from "./images/defaultProfile.jpg"
import { socket } from "../App";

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

  //Format topic name for display
  const formattedTopicName = topicName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
    
  // Navigate to login page
  const redirectToLogin = () => {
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

  // Handle edit community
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

  // Load community description and check if user is creator
  useEffect(() => {
    const loadCommunityData = async () => {
      try {
        console.log("Loading community data for:", formattedTopicName);

        // First check if we have the community ID in sessionStorage (from navigation)
        const communityId = sessionStorage.getItem("currentCommunityId");
        const communityNameFromSession = sessionStorage.getItem("currentCommunityName");

        if (communityId) {
          console.log(`Found community ID in session: ${communityId}`);

          // First check localStorage for custom communities
          const communitiesStr = localStorage.getItem("customCommunities");
          if (communitiesStr) {
            const communities = JSON.parse(communitiesStr);

            // Try to find by ID first (most reliable)
            let community = communities.find(c => c.id === communityId);

            // If not found and it's not a default community ID, try to find by name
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

              // Check if current user is the creator - note we do this separately in another useEffect
              // that depends on communityData to ensure it's always using the most accurate data
              return;
            }

          }
        } else {
          // No community ID in session, try to find by name
          // (this is only for backward compatibility)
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

              // Store the ID in session for future use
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
            
            // If not found by ID, fall back to finding by name (legacy support)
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


  const getUsername = (user) => {
    if (!user) return "Unknown User";

    if (user.attributes && user.attributes.username) {
      return user.attributes.username;
    }

    return user.username || user.email || `User ${user.id}`;
  };
  

  const handleDeletePost = (postId) => {
    setPostToDelete(postId);
    setShowDeleteConfirm(true);
  };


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


  const cancelDeletePost = () => {
    setShowDeleteConfirm(false);
    setPostToDelete(null);
  };


  // Fetch posts for this topic
  useEffect(() => {

    setPosts([]);

    if (communityData) {
      fetchPosts();
    }
  }, [topicName, communityData]);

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
      
      // If we don't have community data yet, don't try to fetch posts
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

        // ONLY use communityId for filtering, never the topic name
        const topicPosts = flatData.filter(post => {
          if (post.attributes?.type === "community") {
            return false;
          }

          return post.attributes &&
                post.attributes.communityId === communityId;
        });
        

        console.log(`Found ${topicPosts.length} posts for community ID ${communityId}:`, topicPosts);
        setPosts(topicPosts);
      } else {
        console.error('Failed to fetch posts:', response.status, response.statusText);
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
      
      // Get the community ID for this post
      const communityId = communityData ? communityData.id : null;

      const postData = {
        authorID: userID,
        content: newPostContent,
        attributes: {
          topic: topicName,
          communityId: communityId, // Include the community ID in the post attributes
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

        const newPost = {
          id: responseData.id,
          authorID: userID,
          content: newPostContent,
          created: new Date().toISOString(),
          attributes: {
            topic: topicName,
            communityId: communityId,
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
  const [selectedUserID, setSelectedUserID] = useState("");

  const handleSelect = (index) => {
    setSelectedIndex(index);
    setSelectedUserID(() => (connections[index]).toUser.id);
  };

  const [connections, setConnections] = useState([]);
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: connections.length,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(null);

  // variable for userToken to check authorization
  const userToken = sessionStorage.getItem("token");

  // useEffect hook, this will run everything inside the callback
  // function once when the component loads
  // the dependency array has userToken inside of it, which means the useEffect will
  // run everything inside of it everytime the userToken variable changes
  useEffect(() => {
    console.log(userToken);

    // if the user is not logged in, go back to the default route, which will take them to the login page
    if (!userToken) {
      navigate("/");
    }
  }, [userToken, navigate]);

  const loadFriends = () => {
    fetch(
      process.env.REACT_APP_API_PATH +
        "/connections?fromUserID=" +
        sessionStorage.getItem("user"),
      {
        method: "get",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
      }
    )
      .then((res) => res.json())
      .then(
        (result) => {
          setIsLoaded(true);
          setConnections(result[0]);
          console.log(result[0]);
        },
        (error) => {
          setIsLoaded(true);
          setError(error);
        }
      );
  };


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
                          onClick={() => {setShareModalVis(() => !shareModal); console.log(shareModal); loadFriends();}}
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
                  {connections.map((connect, index) => (
                      <div key={index} className={`${styles.iconSlide} ${selectedIndex === index ? styles.selected : ""}`} onClick={() => handleSelect(index)}>
                        <div className={styles.iconContainer}>
                          <img src={defaultProfile} alt={(connections[index]).toUser.attributes.picture} className={styles.iconImage}/>
                          <p className={styles.iconName}>{(connections[index]).toUser.attributes.username} {index}</p>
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
                    handleShare(selectedIndex, window.location.href);
                    console.log(selectedUserID);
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