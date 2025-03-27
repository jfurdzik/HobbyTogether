import IconButton from "@mui/material/IconButton";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMediaQuery, useTheme, Button, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import accountCircle from "../pages/community_page/assets/account-circle.svg";
import icon from "../pages/community_page/assets/icon.svg";
import notifications from "../pages/community_page/assets/notifications.svg"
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

const mobileStyles = {
  content: {
    width: "100%",
    padding: "10px",
    overflow: "hidden"
  },
  headline: {
    fontSize: "6vmin",
    textAlign: "center",
    margin: "10px 0"
  },
  carousel: {
    display: "flex",
    overflowX: "auto",
    padding: "10px 0",
    WebkitOverflowScrolling: "touch"
  },
  item: {
    minWidth: "100px",
    marginRight: "10px"
  },
  imageWrapper: {
    width: "90px",
    height: "90px"
  },
  sectionTitle: {
    fontSize: "5vmin"
  }
};

export const Community = () => {
  const navigate = useNavigate();
  const [followedCommunities, setFollowedCommunities] = useState([]);
  const [customCommunities, setCustomCommunities] = useState([]);
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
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
            }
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
                  authorID: post.authorID
                })) : 
              [];
            
            const allCommunities = [...communities];
            
            serverCommunities.forEach(serverComm => {
              if (!communities.some(c => c.name === serverComm.name)) {
                allCommunities.push(serverComm);
              }
            });
            
            setCustomCommunities(allCommunities);
            

            localStorage.setItem("customCommunities", JSON.stringify(allCommunities));
            sessionStorage.setItem("customCommunities", JSON.stringify(allCommunities));
          }
        } catch (error) {
          console.error("Error fetching communities from server:", error);
        }
      }
      
      setLoading(false);
    };
    

    const loadFollowedCommunities = () => {
      if (!currentUserID) return;
      
      try {

        const savedSelections = localStorage.getItem(`selectedHobbies_${currentUserID}`);
        if (savedSelections) {
          setFollowedCommunities(JSON.parse(savedSelections));
          return;
        }
        
       
        const sessionSelections = sessionStorage.getItem(`selectedHobbies_${currentUserID}`);
        if (sessionSelections) {
          setFollowedCommunities(JSON.parse(sessionSelections));
        }
      } catch (e) {
        console.error("Error loading followed communities:", e);
      }
      
    
      if (token) {
        fetch(`https://webdev.cse.buffalo.edu/hci/api/api/altf4/users/${currentUserID}`, {
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
          }
        })
        .then(response => response.json())
        .then(userData => {
          if (userData.attributes?.selectedHobbies) {
            setFollowedCommunities(userData.attributes.selectedHobbies);
            
           
            localStorage.setItem(
              `selectedHobbies_${currentUserID}`, 
              JSON.stringify(userData.attributes.selectedHobbies)
            );
            sessionStorage.setItem(
              `selectedHobbies_${currentUserID}`, 
              JSON.stringify(userData.attributes.selectedHobbies)
            );
          }
        })
        .catch(error => {
          console.error("Error fetching user data:", error);
        });
      }
    };
    
    loadCommunities();
    loadFollowedCommunities();
  }, [currentUserID, token]);

  const handleTopicClick = (topicName) => {
    navigate(`/topic/${topicName.toLowerCase().replace(/\s+/g, '-')}`);
  };

  const handleExploreClick = () => {
    navigate('/explore');
  }

  const handleCreateCommunity = () => {
    navigate('/create-community');
  }

  return (
      <div className={styles.content} style={isMobile ? mobileStyles.content : {}}>
        <header className={styles["top-app-bar"]}>
          <div className={styles["leading-trailing"]}>
            <IconButton color="default" size={isMobile ? "small" : "medium"}>
              <div className={styles.container}>
                <div className={styles["state-layer"]}>
                  <img className={styles.img} alt="Account" src={accountCircle}/>
                </div>
              </div>
            </IconButton>
            <div className={styles["trailing-icon"]}>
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
              <IconButton color="default" size={isMobile ? "small" : "medium"}>
                <div className={styles.container}>
                  <div className={styles["state-layer"]}>

                  </div>
                </div>
              </IconButton>
            </div>
          </div>
          <h1 className={styles.headline} style={isMobile ? mobileStyles.headline : {}}>Welcome!</h1>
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
                padding: isMobile ? "8px 15px" : "10px 20px",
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
              <h2 
                className={styles.title} 
                style={isMobile ? mobileStyles.sectionTitle : {}}
              >
                Explore More Communities
              </h2>
              <div className={styles.avatar}/>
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

            <div 
              className={styles.carousel} 
              style={isMobile ? mobileStyles.carousel : {}}
            >
              {defaultCommunities.map((name, index) => (
                <div
                  key={`default-${name}`}
                  className={styles.item}
                  onClick={() => handleTopicClick(name)}
                  style={{
                    cursor: 'pointer',
                    ...(isMobile ? mobileStyles.item : {})
                  }}
                >
                  <div
                    className={styles["image-wrapper"]}
                    style={{
                      backgroundColor: `hsl(${index * 40}, 70%, 60%)`,
                      backgroundImage: `url(${imageUrls[name]})`,
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat',
                      ...(isMobile ? mobileStyles.imageWrapper : {})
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
                  onClick={() => handleTopicClick(community.name)}
                  style={{
                    cursor: 'pointer',
                    ...(isMobile ? mobileStyles.item : {})
                  }}
                >
                  <div
                    className={styles["image-wrapper"]}
                    style={{
                      backgroundImage: `url(${community.imageUrl || defaultCommunityImage})`,
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: 'cover',
                      ...(isMobile ? mobileStyles.imageWrapper : {})
                    }}
                  >
                    <div className="image"/>
                  </div>
                  <span className={styles.label}>{community.name}</span>
                </div>
              ))}
            </div>
          </section>

          {isLoggedIn && (
            <section className={styles["section-2"]}>
              <div className={styles["title-header-2"]}>
                <h2 
                  className={styles["title-2"]}
                  style={isMobile ? mobileStyles.sectionTitle : {}}
                >
                  Recommended for you
                </h2>
                <IconButton color="default" size={isMobile ? "small" : "medium"}>
                  <div className={styles.container}>
                    <div className={styles["state-layer"]}>
                      <img className={styles.img} alt="More options" src={icon}/>
                    </div>
                  </div>
                </IconButton>
              </div>

              <div 
                className={styles["carousel-2"]}
                style={isMobile ? {
                  ...mobileStyles.carousel,
                  flexDirection: isMobile ? "column" : "row"
                } : {}}
              >
                {["Pilates", "Knitting"].map((name, index) => (
                    <div 
                      key={name}
                      style={{
                        display: "flex", 
                        flexDirection: "column", 
                        width: isMobile ? "100%" : "100%",
                        marginBottom: isMobile ? "15px" : 0
                      }}
                    >
                      <div
                          className={styles["item-2"]}
                          onClick={() => handleTopicClick(name)}
                          style={{
                            cursor: "pointer",
                            backgroundColor: `hsl(${index * 50 + 140}, 70%, 60%)`,
                            backgroundImage: `url(${imageUrls[name]})`,
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                            backgroundSize: "cover",
                            height: isMobile ? "150px" : undefined
                          }}
                      >
                      </div>
                      <span className={styles.label}>{name}</span>
                    </div>
                ))}
              </div>
            </section>
          )}

          {isLoggedIn && followedCommunities.length > 0 && (
            <section className={styles.section} style={{ marginTop: "30px" }}>
              <div className={styles["title-header"]}>
                <h2 
                  className={styles.title}
                  style={isMobile ? mobileStyles.sectionTitle : {}}
                >
                  Communities you follow
                </h2>
                <div className={styles.avatar}/>
                <IconButton 
                  color="default" 
                  size={isMobile ? "small" : "medium"} 
                  onClick={handleExploreClick}
                >
                  <div className={styles.container}>
                    <div className={styles["state-layer"]}>
                      <img className={styles.img} alt="Manage followed" src={icon}/>
                    </div>
                  </div>
                </IconButton>
              </div>

              <div 
                className={styles.carousel}
                style={isMobile ? mobileStyles.carousel : {}}
              >
                {followedCommunities.map((name, index) => {
                  const isCustom = customCommunities.some(community => community.name === name);
                  const customCommunity = isCustom ? 
                    customCommunities.find(community => community.name === name) : null;
                  
                  return (
                    <div
                      key={name}
                      className={styles.item}
                      onClick={() => handleTopicClick(name)}
                      style={{
                        cursor: 'pointer',
                        ...(isMobile ? mobileStyles.item : {})
                      }}
                    >
                      <div
                        className={styles["image-wrapper"]}
                        style={{
                          backgroundColor: !isCustom ? `hsl(${index * 40 + 180}, 70%, 60%)` : undefined,
                          backgroundImage: isCustom ? 
                            `url(${customCommunity?.imageUrl || defaultCommunityImage})` : 
                            `url(${imageUrls[name] || defaultCommunityImage})`,
                          backgroundPosition: 'center',
                          backgroundRepeat: 'no-repeat',
                          backgroundSize: 'cover',
                          ...(isMobile ? mobileStyles.imageWrapper : {})
                        }}
                      >
                        <div className={`image image-${index + 1}`}/>
                      </div>
                      <span className={styles.label}>{name}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </main>
      </div>
  );
};