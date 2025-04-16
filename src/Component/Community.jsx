import IconButton from "@mui/material/IconButton";
import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useMediaQuery, useTheme, Button, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import accountCircle from "../pages/community_page/assets/account-circle.svg";
import refresh from "../pages/community_page/assets/refresh.png";
import icon from "../pages/community_page/assets/icon.svg";
import notifications from "../pages/community_page/assets/notifications.svg";
import styles from "../pages/community_page/community.module.css";

import volleyIcon from "./images/volleyball.png";
import basketIcon from "./images/basketball.png";
import musicIcon from "./images/music.png";
import bookIcon from "./images/book.png";
import movieIcon from "./images/movie.png";
import videoGameIcon from "./images/videoGame.png";
import iceSkateIcon from "./images/iceSkate.png";
import knitIcon from "./images/knit.png";
import pilatesIcon from "./images/pilates.png";
import defaultCommunityImage from "./images/defaultCommunity.png";

const desktopStyles = {
  content: {
    width: "100%",
    overflow: "hidden",
    boxSizing: "border-box",
    minHeight: "100vh"
  },
  headline: {
    fontSize: "2.5rem",
    textAlign: "center",
    margin: "20px 0"
  },
  carousel: {
    display: "flex",
    overflowX: "auto",
    padding: "20px 0",
    WebkitOverflowScrolling: "touch",
    gap: "20px",
    scrollbarWidth: "thin",
    scrollbarColor: "#4A4E69 #f1f1f1",
    "&::-webkit-scrollbar": {
      height: "8px"
    },
    "&::-webkit-scrollbar-track": {
      background: "#f1f1f1",
      borderRadius: "10px"
    },
    "&::-webkit-scrollbar-thumb": {
      background: "#4A4E69",
      borderRadius: "10px",
      "&:hover": {
        background: "#3a3e59"
      }
    }
  },
  item: {
    minWidth: "120px",
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  imageWrapper: {
    width: "100px",
    height: "100px",
    borderRadius: "12px",
    marginBottom: "10px"
  },
  sectionTitle: {
    fontSize: "1.8rem",
    margin: "20px 0 10px 0"
  },
  button: {
    padding: "10px 20px",
    fontSize: "1rem"
  }
};

const mobileStyles = {
  content: {
    width: "100%",
    marginLeft: "0",
    padding: "15px",
    overflow: "hidden",
    boxSizing: "border-box",
    minHeight: "100vh"
  },
  headline: {
    fontSize: "1.8rem",
    textAlign: "center",
    margin: "15px 0"
  },
  carousel: {
    display: "flex",
    overflowX: "auto",
    padding: "15px 0",
    WebkitOverflowScrolling: "touch",
    gap: "15px",
    scrollbarWidth: "none",
    "&::-webkit-scrollbar": {
      display: "none"
    }
  },
  item: {
    minWidth: "90px",
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  imageWrapper: {
    width: "80px",
    height: "80px",
    borderRadius: "10px",
    marginBottom: "8px"
  },
  sectionTitle: {
    fontSize: "1.4rem",
    margin: "15px 0 8px 0"
  },
  button: {
    padding: "8px 16px",
    fontSize: "0.9rem"
  }
};

export const Community = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [followedCommunities, setFollowedCommunities] = useState([]);
  const [followedCommunityData, setFollowedCommunityData] = useState([]);
  const [customCommunities, setCustomCommunities] = useState([]);
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [sidebarVisible, setSidebarVisible] = useState(!isMobile);
  const isReturningRef = useRef(false);
  const lastRefreshTimeRef = useRef(Date.now());
  const refreshIntervalRef = useRef(null);
  
  const currentUserID = sessionStorage.getItem("user");
  const token = sessionStorage.getItem("token");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const imageUrls = {
    "Volleyball": volleyIcon, 
    "Basketball": basketIcon, 
    "Music": musicIcon, 
    "Video Games": videoGameIcon, 
    "Reading": bookIcon, 
    "Movies": movieIcon, 
    "Ice Skating": iceSkateIcon, 
    "Pilates": pilatesIcon, 
    "Knitting": knitIcon
  };

  const defaultCommunities = [
    "Volleyball", "Basketball", "Music", "Video Games", "Movies",
    "Reading", "Ice Skating", "Pilates", "Knitting"
  ];

  useEffect(() => {
    setIsLoggedIn(token && currentUserID ? true : false);
  }, [token, currentUserID]);


  useEffect(() => {
   
    if (refreshIntervalRef.current) {
      clearInterval(refreshIntervalRef.current);
    }
    
   
    if (token) {
      refreshIntervalRef.current = setInterval(() => {
       
        if (Date.now() - lastRefreshTimeRef.current > 30000) {
          console.log("Background sync: Checking for server changes");
          fetchServerCommunities();
          lastRefreshTimeRef.current = Date.now();
        }
      }, 30000); 
    }
    
    return () => {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, [token]);

 
  const fetchServerCommunities = async () => {
    if (!token) return;
    
    try {
      const apiUrl = "https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts";
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
       
        cache: "no-store"
      });
      
      if (response.ok) {
        const data = await response.json();
        const serverCommunities = Array.isArray(data) ? 
          (Array.isArray(data[0]) ? data[0] : data) 
            .filter(post => post.attributes?.type === "community")
            .map(post => ({
              id: post.attributes.communityId || `server-${post.id}`,
              serverId: post.id,
              name: post.content,
              imageUrl: post.attributes.imageUrl || defaultCommunityImage,
              description: post.attributes.description || "",
              creatorID: post.attributes.creatorID || post.authorID.toString()
            })) : 
          [];
        
     
        const localCommunitiesStr = localStorage.getItem("customCommunities");
        let localCommunities = [];
        
        if (localCommunitiesStr) {
          try {
            localCommunities = JSON.parse(localCommunitiesStr);
          } catch (e) {
            console.error("Error parsing local communities:", e);
          }
        }
        
       
        const localServerIds = localCommunities
          .filter(c => c.serverId) 
          .map(c => c.serverId);
        
        const serverIds = serverCommunities.map(c => c.serverId);
        
      
        const deletedServerIds = localServerIds.filter(id => !serverIds.includes(id));
        
        if (deletedServerIds.length > 0) {
          console.log("Found communities deleted on server:", deletedServerIds);
          
   
          const updatedCommunities = localCommunities.filter(community => 
            !community.serverId || !deletedServerIds.includes(community.serverId)
          );
          
   
          if (updatedCommunities.length !== localCommunities.length) {
            console.log("Updating local communities to reflect server deletions");
            localStorage.setItem("customCommunities", JSON.stringify(updatedCommunities));
            sessionStorage.setItem("customCommunities", JSON.stringify(updatedCommunities));
            
        
            setCustomCommunities(updatedCommunities);
            
          
            updateFollowedCommunitiesAfterDeletion(updatedCommunities);
          }
        }
        
      
        const newServerCommunities = serverCommunities.filter(
          serverComm => !localCommunities.some(localComm => 
            localComm.serverId === serverComm.serverId
          )
        );
        
        if (newServerCommunities.length > 0) {
          console.log("Found new communities on server:", newServerCommunities);
          
     
          const updatedCommunities = [...localCommunities, ...newServerCommunities];
          
         
          localStorage.setItem("customCommunities", JSON.stringify(updatedCommunities));
          sessionStorage.setItem("customCommunities", JSON.stringify(updatedCommunities));
          
       
          setCustomCommunities(updatedCommunities);
        }
      }
    } catch (error) {
      console.error("Error during server sync:", error);
    }
  };
  

  const updateFollowedCommunitiesAfterDeletion = (updatedCommunities) => {
    try {
     
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('selectedHobbies_')) {
          const followedCommunitiesStr = localStorage.getItem(key);
          if (followedCommunitiesStr) {
            try {
              const followedItems = JSON.parse(followedCommunitiesStr);
              
            
              if (!followedItems.length || typeof followedItems[0] !== 'object') continue;
              
           
              const validFollowedItems = followedItems.filter(item => {
            
                if (item.isDefault) return true;
                
               
                return updatedCommunities.some(comm => comm.id === item.id);
              });
              
            
              if (validFollowedItems.length !== followedItems.length) {
                console.log(`Updating followed communities for ${key} after server sync`);
                localStorage.setItem(key, JSON.stringify(validFollowedItems));
                if (sessionStorage.getItem(key)) {
                  sessionStorage.setItem(key, JSON.stringify(validFollowedItems));
                }
                
              
                if (key === `selectedHobbies_${currentUserID}`) {
                  const validNames = validFollowedItems
                    .filter(item => item && typeof item.name === 'string')
                    .map(item => item.name);
                  
                  setFollowedCommunities(validNames);
                  
                
                  const stateValidFollowedData = validFollowedItems.map(item => {
                    if (item.isDefault) {
                      return {
                        name: item.name,
                        isCustom: false
                      };
                    } else {
                      const community = updatedCommunities.find(c => c.id === item.id);
                      if (community) {
                        return {
                          ...community,
                          isCustom: true
                        };
                      }
                      return null;
                    }
                  }).filter(item => item !== null);
                  
                  setFollowedCommunityData(stateValidFollowedData);
                }
              }
            } catch (e) {
              console.error(`Error updating followed communities for ${key}:`, e);
            }
          }
        }
      }
    } catch (e) {
      console.error("Error updating followed communities after deletion:", e);
    }
  };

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
        
        return {
          name: name,
          isDefault: true
        };
      });
  };

  useEffect(() => {
   
    if (isReturningRef.current) {
      console.log("Returning to Community page - forcing server sync");
 
      setCustomCommunities([]);
      setFollowedCommunityData([]);
      
     
      isReturningRef.current = false;
      
    
      fetchServerCommunities();
    } else {
      
      isReturningRef.current = true;
    }

    const loadCommunities = async () => {
      setLoading(true);
      
      let communities = [];
      try {
        const storedCommunities = localStorage.getItem("customCommunities");
        if (storedCommunities) {
          communities = JSON.parse(storedCommunities);
          setCustomCommunities(communities);
        }
      } catch (e) {
        console.error("Error loading from localStorage:", e);
        
        try {
          const sessionCommunities = sessionStorage.getItem("customCommunities");
          if (sessionCommunities) {
            communities = JSON.parse(sessionCommunities);
            setCustomCommunities(communities);
          }
        } catch (e) {
          console.error("Error loading from sessionStorage:", e);
        }
      }
      
      if (token) {
        try {
          const apiUrl = "https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts";
          const response = await fetch(apiUrl, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "Authorization": "Bearer " + token
            },
       
            cache: "no-store"
          });
          
          if (response.ok) {
            const data = await response.json();
            const serverCommunities = Array.isArray(data) ? 
              (Array.isArray(data[0]) ? data[0] : data) 
                .filter(post => post.attributes?.type === "community")
                .map(post => ({
                  id: post.attributes.communityId || `server-${post.id}`,
                  serverId: post.id,
                  name: post.content,
                  imageUrl: post.attributes.imageUrl || defaultCommunityImage,
                  description: post.attributes.description || "",
                  creatorID: post.attributes.creatorID || post.authorID.toString()
                })) : 
              [];
            
      
            const localOnlyIds = communities
              .filter(comm => comm.serverId)
              .filter(comm => !serverCommunities.some(sc => sc.serverId === comm.serverId))
              .map(comm => comm.id);
              
            if (localOnlyIds.length > 0) {
              console.log("Found communities deleted on server:", localOnlyIds);
            
              communities = communities.filter(comm => 
                !comm.serverId || serverCommunities.some(sc => sc.serverId === comm.serverId)
              );
            }
            
          
            const allCommunities = [...communities];
            
            serverCommunities.forEach(serverComm => {
              if (!communities.some(c => c.id === serverComm.id)) {
                allCommunities.push(serverComm);
              }
            });
            
            
            setCustomCommunities(allCommunities);
            
            localStorage.setItem("customCommunities", JSON.stringify(allCommunities));
            sessionStorage.setItem("customCommunities", JSON.stringify(allCommunities));
            
           
            lastRefreshTimeRef.current = Date.now();
          }
        } catch (error) {
          console.error("Error fetching communities from server:", error);
        }
      }
      
      setLoading(false);
    };
    
    const loadFollowedCommunities = () => {
      if (!currentUserID) return;
      
      console.log("Loading followed communities for user ID:", currentUserID);
      
     
      sessionStorage.removeItem(`processed_followed_${currentUserID}`);
      
      try {
        if (token) {
          console.log("Token available, fetching user data from server");
          
          fetch(`https://webdev.cse.buffalo.edu/hci/api/api/altf4/users/${currentUserID}`, {
            headers: {
              "Content-Type": "application/json",
              "Authorization": "Bearer " + token
            },
        
            cache: "no-store"
          })
          .then(response => response.json())
          .then(userData => {
            console.log("Server user data:", userData);
            
            if (userData.attributes?.selectedHobbiesData) {
              const savedData = userData.attributes.selectedHobbiesData;
              
              if (Array.isArray(savedData)) {
                console.log("Found selectedHobbiesData on server:", savedData);
                
                const validNames = savedData
                  .filter(item => item && typeof item === 'object' && typeof item.name === 'string')
                  .map(item => item.name);
                
                console.log("Setting followed communities to:", validNames);
                setFollowedCommunities(validNames);
                
                localStorage.setItem(`selectedHobbies_${currentUserID}`, JSON.stringify(savedData));
                sessionStorage.setItem(`selectedHobbies_${currentUserID}`, JSON.stringify(savedData));
                
                const storedCommunities = JSON.parse(localStorage.getItem("customCommunities") || "[]");
                processCommunityData(savedData, storedCommunities);
                
                sessionStorage.setItem(`processed_followed_${currentUserID}`, "true");
                return; 
              }
            }
            else if (userData.attributes?.selectedHobbies) {
              const oldFormatNames = userData.attributes.selectedHobbies;
              
              if (Array.isArray(oldFormatNames)) {
                console.log("Found selectedHobbies on server:", oldFormatNames);
                setFollowedCommunities(oldFormatNames);
                
                const newFormatItems = convertToNewFormat(oldFormatNames);
                
                localStorage.setItem(`selectedHobbies_${currentUserID}`, JSON.stringify(newFormatItems));
                sessionStorage.setItem(`selectedHobbies_${currentUserID}`, JSON.stringify(newFormatItems));
                
                const storedCommunities = JSON.parse(localStorage.getItem("customCommunities") || "[]");
                processCommunityData(newFormatItems, storedCommunities);
                
                sessionStorage.setItem(`processed_followed_${currentUserID}`, "true");
                return; 
              }
            }
            
            console.log("No valid followed data on server, falling back to local storage");
            loadFromLocalStorage();
          })
          .catch(error => {
            console.error("Error fetching user data:", error);
            loadFromLocalStorage();
          });
        } else {
          console.log("No token available, loading from local storage only");
          loadFromLocalStorage();
        }
      } catch (e) {
        console.error("Error in loadFollowedCommunities:", e);
        setFollowedCommunities([]);
        setFollowedCommunityData([]);
      }
    };
    
    const loadFromLocalStorage = () => {
      try {
        console.log("Loading followed communities from localStorage");
        const savedSelections = localStorage.getItem(`selectedHobbies_${currentUserID}`);
        let followedItems = [];
        
        if (savedSelections) {
          try {
            followedItems = JSON.parse(savedSelections);
            console.log("Loaded from localStorage:", followedItems);
          } catch (e) {
            console.error("Error parsing followed communities:", e);
            followedItems = [];
          }
        } else {
          console.log("Checking sessionStorage as fallback");
          const sessionSelections = sessionStorage.getItem(`selectedHobbies_${currentUserID}`);
          if (sessionSelections) {
            try {
              followedItems = JSON.parse(sessionSelections);
              console.log("Loaded from sessionStorage:", followedItems);
            } catch (e) {
              console.error("Error parsing session followed communities:", e);
              followedItems = [];
            }
          }
        }
        
        if (followedItems.length > 0) {
          const isNewFormat = typeof followedItems[0] === 'object' && followedItems[0] !== null;
          
          if (isNewFormat) {
            console.log("Detected new format for followed communities");
          
            const communityNames = followedItems
              .filter(item => item && typeof item === 'object' && typeof item.name === 'string')
              .map(item => item.name);
              
            console.log("Setting followed communities to names:", communityNames);
            setFollowedCommunities(communityNames);
            
            const storedCommunities = JSON.parse(localStorage.getItem("customCommunities") || "[]");
            processCommunityData(followedItems, storedCommunities);
          } else {
            console.log("Detected old format for followed communities");
            
            setFollowedCommunities(followedItems);
            
            const storedCommunities = JSON.parse(localStorage.getItem("customCommunities") || "[]");
            
            const newFormatItems = convertToNewFormat(followedItems);
            
            localStorage.setItem(`selectedHobbies_${currentUserID}`, JSON.stringify(newFormatItems));
            sessionStorage.setItem(`selectedHobbies_${currentUserID}`, JSON.stringify(newFormatItems));
            
            processCommunityData(newFormatItems, storedCommunities);
          }
        } else {
          console.log("No followed communities found in local storage");

          setFollowedCommunities([]);
          setFollowedCommunityData([]);
        }
        
        sessionStorage.setItem(`processed_followed_${currentUserID}`, "true");
      } catch (error) {
        console.error("Error in loadFromLocalStorage:", error);
        setFollowedCommunities([]);
        setFollowedCommunityData([]);
      }
    };
    
    const processCommunityData = (followedItems, storedCommunities) => {
      console.log("Processing community data", { followedItems, storedCommunities });
      
      if (!Array.isArray(followedItems) || !Array.isArray(storedCommunities)) {
        console.error("Invalid data in processCommunityData", { followedItems, storedCommunities });
        setFollowedCommunityData([]);
        return;
      }
      
      const followedData = followedItems
        .filter(item => item && typeof item === 'object') 
        .map(item => {
          if (!item || typeof item !== 'object') {
            return null;
          }
          
          if (item.isDefault) {
            if (typeof item.name !== 'string') {
              return null;
            }
            
            return {
              name: item.name,
              isCustom: false
            };
          }
          
          if (item.id) {
            const customCommunity = storedCommunities.find(c => c.id === item.id);
            if (customCommunity) {
              return {
                ...customCommunity,
                isCustom: true
              };
            }
          }
          
          return null;
        });
      
      const validFollowedData = followedData.filter(item => item !== null);
      
      console.log("Valid followed community data:", validFollowedData);
      
      if (validFollowedData.length !== followedData.filter(Boolean).length) {
        const validItems = followedItems
          .filter((item, index) => followedData[index] !== null)
          .filter(item => item && typeof item === 'object'); 
        
        console.log("Updating stored preferences with valid items:", validItems);
        localStorage.setItem(`selectedHobbies_${currentUserID}`, JSON.stringify(validItems));
        sessionStorage.setItem(`selectedHobbies_${currentUserID}`, JSON.stringify(validItems));
        
        const validNames = validFollowedData
          .filter(item => item && typeof item.name === 'string')
          .map(item => item.name);
          
        console.log("Setting followed communities to valid names:", validNames);
        setFollowedCommunities(validNames);
      }
      
      setFollowedCommunityData(validFollowedData);
    };
    
    const handleSidebarChange = () => {
      const sidebar = document.querySelector('.sidenav');
      setSidebarVisible(sidebar && window.getComputedStyle(sidebar).display !== 'none');
    };

    const observer = new MutationObserver(handleSidebarChange);
    const sidebar = document.querySelector('.sidenav');
    if (sidebar) {
      observer.observe(sidebar, { attributes: true, attributeFilter: ['style', 'class'] });
    }

    handleSidebarChange();
    
    loadCommunities().then(() => {
      setTimeout(() => {
        loadFollowedCommunities();
      }, 100);
    });
    
    return () => {
      observer.disconnect();
    };
  }, [currentUserID, token, location.key]);

  const handleTopicClick = (topicName, communityId) => {
    if (communityId) {
      sessionStorage.setItem("currentCommunityId", communityId);
      sessionStorage.setItem("currentCommunityName", topicName);
    } else {
      const defaultCommunityId = `default-${topicName.toLowerCase().replace(/\s+/g, '-')}`;
      sessionStorage.setItem("currentCommunityId", defaultCommunityId);
      sessionStorage.setItem("currentCommunityName", topicName);
    }
    navigate(`/topic/${topicName.toLowerCase().replace(/\s+/g, '-')}`);
  };

  const handleExploreClick = () => {
    navigate('/explore');
  };

  const handleCreateCommunity = () => {
    navigate('/create-community');
  };

  const currentStyles = isMobile ? mobileStyles : desktopStyles;

  return (
    <div 
      className={styles.content} 
      style={
        !isMobile 
          ? desktopStyles.content
          : sidebarVisible 
            ? { ...mobileStyles.content, width: "calc(100% - 120px)", marginLeft: "120px" }
            : mobileStyles.content
      }
    >
      <header className={styles["top-app-bar"]}>
        <div className={styles["leading-trailing"]}>
          <IconButton 
            color="default" 
            size={isMobile ? "small" : "medium"}
            onClick={() => fetchServerCommunities()} 
            title="Refresh Communities"
          >
            <div className={styles.container}>
              <div className={styles["state-layer"]}>
                <img className={styles.img} alt="Refresh" src={refresh}/>
              </div>
            </div>
          </IconButton>
          {/* commented this out bc notifications button does nothing rn */}
          {/* <div className={styles["trailing-icon"]}>
            <IconButton color="default" size={isMobile ? "small" : "medium"}>
              <div className={styles.container}>
                <div className={styles["state-layer"]}>
                  <img
                    className={styles.img}
                    alt="Notifications"
                    src={notifications}
                  />
                </div>
              </div>
            </IconButton>
          </div> */}
        </div>
        <h1 className={styles.headline} style={currentStyles.headline}>Welcome!</h1>
      </header>

      {isLoggedIn && (
        <Box 
          sx={{
            display: 'flex',
            justifyContent: 'center',
            my: 2
          }}
        >
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleCreateCommunity}
            sx={{
              backgroundColor: "#4CAF50",
              borderRadius: "20px",
              padding: currentStyles.button.padding,
              fontSize: currentStyles.button.fontSize,
              "&:hover": {
                backgroundColor: "#388E3C"
              }
            }}
          >
            Create New Community
          </Button>
        </Box>
      )}

      <main className={styles.home}>
        <section className={styles.section}>
          <div className={styles["title-header"]}>
            <h2 className={styles.title} style={currentStyles.sectionTitle}>
              Explore More Communities
            </h2>
            <IconButton 
              color="default" 
              size={isMobile ? "small" : "medium"} 
              onClick={handleExploreClick}
            >
              <div className={styles.container}>
                <div className={styles["state-layer"]}>
                  <img className={styles.img} alt="More options" src={icon}/>
                </div>
              </div>
            </IconButton>
          </div>

          <div className={styles.carousel} style={currentStyles.carousel}>
            {defaultCommunities.map((name, index) => (
              <div
                key={`default-${name}`}
                className={styles.item}
                onClick={() => handleTopicClick(name)}
                style={{
                  cursor: 'pointer',
                  ...currentStyles.item
                }}
              >
                <div
                  className={styles["image-wrapper"]}
                  style={{
                    backgroundColor: `hsl(${index * 40}, 70%, 60%)`,
                    backgroundImage: `url(${imageUrls[name]})`,
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    ...currentStyles.imageWrapper
                  }}
                >
                  <div className={`image image-${index + 1}`}/>
                </div>
                <span className={styles.label}>{name}</span>
              </div>
            ))}

            {customCommunities.map((community, index) => (
              <div
                key={`custom-${community.id}`}
                className={styles.item}
                onClick={() => handleTopicClick(community.name, community.id)}
                style={{
                  cursor: 'pointer',
                  ...currentStyles.item
                }}
              >
                <div
                  className={styles["image-wrapper"]}
                  style={{
                    backgroundImage: `url(${community.imageUrl || defaultCommunityImage})`,
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    ...currentStyles.imageWrapper
                  }}
                >
                  <div className="image"/>
                </div>
                <span className={styles.label}>{community.name}</span>
              </div>
            ))}
          </div>
        </section>

        {isLoggedIn && followedCommunityData.length > 0 && (
          <section className={styles.section} style={{ marginTop: "30px" }}>
            <div className={styles["title-header"]}>
              <h2 className={styles.title} style={currentStyles.sectionTitle}>
                Communities you follow
              </h2>
            </div>

            <div className={styles.carousel} style={currentStyles.carousel}>
              {followedCommunityData.map((community, index) => {
                if (community.isCustom && !customCommunities.some(c => c.id === community.id)) {
                  return null;
                }
                
                const communityId = community.isCustom ? community.id : null;
                
                return (
                  <div
                    key={community.isCustom ? `followed-custom-${community.id}` : `followed-default-${community.name}`}
                    className={styles.item}
                    onClick={() => handleTopicClick(community.name, communityId)}
                    style={{
                      cursor: 'pointer',
                      ...currentStyles.item
                    }}
                  >
                    <div
                      className={styles["image-wrapper"]}
                      style={{
                        backgroundColor: !community.isCustom ? `hsl(${index * 40 + 180}, 70%, 60%)` : undefined,
                        backgroundImage: community.isCustom ? 
                          `url(${community.imageUrl || defaultCommunityImage})` : 
                          `url(${imageUrls[community.name] || defaultCommunityImage})`,
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: 'cover',
                        ...currentStyles.imageWrapper
                      }}
                    >
                      <div className={`image image-${index + 1}`}/>
                    </div>
                    <span className={styles.label}>{community.name}</span>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );}
