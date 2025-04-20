import React, {useEffect, useState, useRef} from "react";
import {useNavigate} from "react-router-dom";
import { Box, Grid, Button, Typography, Fade, useMediaQuery, useTheme, CircularProgress } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import ShuffleIcon from "@mui/icons-material/Shuffle";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import styles from "./styleguide.module.css";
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

export const Explore = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  

  const imageUrls = [
    volleyIcon, basketIcon, musicIcon, videoGameIcon, bookIcon, 
    movieIcon, iceSkateIcon, pilatesIcon, knitIcon
  ];
  
  const hobbyOrder = [
    "Volleyball", "Basketball", "Music", "Video Games", "Reading", 
    "Movies", "Ice Skating", "Pilates", "Knitting"
  ];
  
  const [customCommunities, setCustomCommunities] = useState([]);
  const [clickedButtons, setClickedButtons] = useState([]);
  const [showUpdateMessage, setShowUpdateMessage] = useState(false);
  const [showAllSelectedMessage, setShowAllSelectedMessage] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const token = sessionStorage.getItem("token");
  const userID = sessionStorage.getItem("user");

  useEffect(() => {
    setLoggedIn(token && userID ? true : false);
  }, [token, userID]);

  useEffect(() => {
    const loadData = async () => {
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
                  isCustom: true,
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
      
    
      const allCommunityNames = [
        ...hobbyOrder, 
        ...communities.map(c => c.name)
      ];
      setClickedButtons(Array(allCommunityNames.length).fill(false));
      
     
      if (userID) {
        try {
          const savedSelections = localStorage.getItem(`selectedHobbies_${userID}`);
          if (savedSelections) {
            const selections = JSON.parse(savedSelections);
            const newSelection = allCommunityNames.map(name => selections.includes(name));
            setClickedButtons(newSelection);
          } else {
        
            const sessionSelections = sessionStorage.getItem(`selectedHobbies_${userID}`);
            if (sessionSelections) {
              const selections = JSON.parse(sessionSelections);
              const newSelection = allCommunityNames.map(name => selections.includes(name));
              setClickedButtons(newSelection);
            }
          }
        } catch (e) {
          console.error("Error loading hobby selections:", e);
        }
        
       
        if (token) {
          try {
            const userResponse = await fetch(`https://webdev.cse.buffalo.edu/hci/api/api/altf4/users/${userID}`, {
              headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
              }
            });
            
            if (userResponse.ok) {
              const userData = await userResponse.json();
              if (userData.attributes?.selectedHobbies) {
                const serverSelections = userData.attributes.selectedHobbies;
                const newSelection = allCommunityNames.map(name => serverSelections.includes(name));
                setClickedButtons(newSelection);
                
            
                localStorage.setItem(`selectedHobbies_${userID}`, JSON.stringify(serverSelections));
                sessionStorage.setItem(`selectedHobbies_${userID}`, JSON.stringify(serverSelections));
              }
            }
          } catch (error) {
            console.error("Error fetching user hobby selections:", error);
          }
        }
      }
      
      setLoading(false);
    };
    loadData();
  }, [userID, token, hobbyOrder.length]);

 
  useEffect(() => {
    if (customCommunities.length > 0) {

      const allCommunityNames = [
        ...hobbyOrder, 
        ...customCommunities.map(c => c.name)
      ];
      
     
      const currentSelections = clickedButtons
        .map((selected, index) => {
          const allNames = [...hobbyOrder, ...customCommunities.map(c => c.name)];
          return selected && index < allNames.length ? allNames[index] : null;
        })
        .filter(name => name !== null);
      
      
      const newSelections = allCommunityNames.map(name => currentSelections.includes(name));
      
     
      if (newSelections.length !== clickedButtons.length) {
        setClickedButtons(newSelections);
      }
    }
  }, [customCommunities, hobbyOrder, clickedButtons]);

  
  const handleButtonClick = (index) => {
    setClickedButtons(prevState => {
      const newState = [...prevState];
      newState[index] = !newState[index];
      return newState;
    });
  };

  const handleRandomSelection = () => {
    setClickedButtons(prevState => {
      
      const unselectedIndexes = prevState
        .map((selected, index) => selected ? -1 : index)
        .filter(index => index !== -1);
      
    
      if (unselectedIndexes.length === 0) {
        setShowAllSelectedMessage(true);
        setTimeout(() => setShowAllSelectedMessage(false), 3000); 
        return prevState;
      }
      

      const randomUnselectedIndex = Math.floor(Math.random() * unselectedIndexes.length);
      const hobbyToSelect = unselectedIndexes[randomUnselectedIndex];
      
    
      const newSelection = [...prevState];
      newSelection[hobbyToSelect] = true;
      
      return newSelection;
    });
  };
  
  const handleClearAll = () => {
    setClickedButtons(Array(hobbyOrder.length + customCommunities.length).fill(false));
  };

  const handleNextClick = async () => {

    if (!loggedIn) {
      navigate("/");
      return;
    }
    

    if (!clickedButtons.includes(true)) {
      setShowUpdateMessage(true);
      setTimeout(() => setShowUpdateMessage(false), 3000);
      return;
    }
    
    setSaving(true);
    
 
    const allCommunityNames = [
      ...hobbyOrder, 
      ...customCommunities.map(c => c.name)
    ];
    
    const selectedHobbies = clickedButtons
      .map((selected, index) => selected && index < allCommunityNames.length ? allCommunityNames[index] : null)
      .filter(hobby => hobby !== null);
    
    localStorage.setItem(`selectedHobbies_${userID}`, JSON.stringify(selectedHobbies));
    sessionStorage.setItem(`selectedHobbies_${userID}`, JSON.stringify(selectedHobbies));
    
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
          
          const updatedAttributes = {
            ...userData.attributes,
            selectedHobbies: selectedHobbies
          };
          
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
        console.error("Error saving to server (continuing anyway):", error);
      }
    }
    
    setSaving(false);
    navigate("/community");
  };

  const allCommunityData = [
    ...hobbyOrder.map((name, index) => ({
      id: `default-${index}`,
      name,
      imageUrl: imageUrls[index],
      isCustom: false
    })),
    ...customCommunities
  ];

  return (
    <Box
      sx={{
        position: "relative",
        backgroundColor: "white",
        height: isMobile ? "100%" : "100%",
        width: isMobile ? "100%" : "92%",
        left: isMobile ? 0 : "120px",
        alignItems: "center",
        justifyContent: "center",
        display: "flex",
        overflowY: "auto",
        padding: isMobile ? "0" : 0,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          backgroundColor: "#f5f5f5",
          height: isMobile ? "80%" : "85vh",
          width: isMobile ? "100%" : "80%",
          margin: isMobile ? "20px" : "20px",
          boxShadow: isMobile ? "none" : "4px 4px 4px #d4d4d4",
          borderRadius: isMobile ? "0" : "10px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "center",
          top: isMobile ? "0" : "20px",
          paddingBottom: isMobile ? "20px" : "20px",
          overflowY: "auto"
        }}
      >
        <h1 style={{ 
          fontSize: isMobile ? "4vmin" : "7vmin",
          marginTop: isMobile ? "10px" : "30px",
          marginBottom: isMobile ? "5px" : "20px",
          textAlign: "center" 
        }}>
          Explore Hobbies
        </h1>

        {loading && (
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            height: '200px'
          }}>
            <CircularProgress />
          </Box>
        )}

        {!loading && (
          <Box
            sx={{
              backgroundColor: "#dfdede",
              maxHeight: isMobile ? "auto" : "80%",
              width: "95%",
              boxShadow: "4px 4px 4px #d4d4d4",
              borderRadius: "10px",
              position: isMobile ? "relative" : "relative",
              bottom: isMobile ? "auto" : "",
              marginTop: isMobile ? "20px" : 0,
              marginBottom: isMobile ? "20px" : "30px",
              padding: isMobile ? "10px 0" : 0,
              overflowY: isMobile ? "auto" : "scroll",
            }}
          >
            <Grid
              container
              spacing={isMobile ? 1 : 3.5}
              sx={{
                margin: 0,
                width: "100%",
                justifyContent: "center",
                padding: isMobile ? "5px" : 0,
                overflowY: "scroll"
              }}
            >
              {allCommunityData.map((community, index) => (
                <Grid
                  item
                  xs={4}
                  key={community.id || `community-${index}`}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                    padding: isMobile ? "5px" : "8px",
                  }}
                >
                  <Button
                    onClick={() => handleButtonClick(index)}
                    sx={{
                      width: isMobile ? "60px" : "100px",
                      height: isMobile ? "60px" : "100px",
                      borderRadius: "50%",
                      backgroundImage: `url(${community.imageUrl})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundColor: "white",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      boxShadow: 3,
                      opacity: clickedButtons[index] ? 0.5 : 1,
                      transition: "opacity 0.3s ease",
                      "&:hover": {
                        backgroundColor: "rgba(0, 0, 0, 0.3)",
                      },
                    }}
                  >
                    {clickedButtons[index] && (
                      <CheckIcon sx={{ color: "white", fontSize: isMobile ? "20px" : "30px" }} />
                    )}
                  </Button>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      marginTop: isMobile ? 0.5 : 1, 
                      fontSize: isMobile ? "8px" : "12px",
                      textAlign: "center"
                    }}
                  >
                    {community.name}
                  </Typography>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {!loading && (
            <>
            <Box
              sx={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                justifyContent: "space-between",
                width: "90%",
                position: isMobile ? "relative" : "relative",
                bottom: isMobile ? "auto" : "auto",
                marginTop: isMobile ? "20px" : "",
              }}
            >
              <Button
                onClick={handleClearAll}
                startIcon={<ClearAllIcon />}
                variant="contained"
                sx={{
                  backgroundColor: "#E15D5D",
                  color: "white",
                  padding: "8px 16px",
                  fontSize: isMobile ? "14px" : "16px",
                  marginBottom: isMobile ? "10px" : 0,
                  "&:hover": {
                    backgroundColor: "#B34A4A",
                  }
                }}
                disabled={saving}
              >
                Clear All
              </Button>

              <Button
                onClick={handleRandomSelection}
                startIcon={<ShuffleIcon />}
                variant="contained"
                sx={{
                  backgroundColor: "#5D93E1",
                  color: "white",
                  padding: "8px 16px",
                  fontSize: isMobile ? "14px" : "16px",
                  "&:hover": {
                    backgroundColor: "#4A75B3",
                  }
                }}
                disabled={saving}
              >
                Add Random Hobby
              </Button>
            </Box>

            <Button
              id="goodButton"
              variant="contained"
              onClick={handleNextClick}
              disabled={saving}
              sx={{
                position: isMobile ? "relative" : "relative",
                boxSizing: "border-box",
                bottom: isMobile ? "auto" : "",
                marginTop: isMobile ? "20px" : "30px",
                backgroundColor: "#4CAF50",
                padding: isMobile ? "12px 20px" : "15px 30px",
                borderRadius: "20px",
                minWidth: "250px",
                "&:hover": {
                  backgroundColor: "#388E3C"
                }
              }}
            >
              {saving ? "Saving..." : (loggedIn ? "Next" : "Log In to Explore!")}
            </Button>
          </>
        )}

        <Box
          sx={{
            position: isMobile ? "fixed" : "absolute",
            bottom: isMobile ? "20px" : "8vh",
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            zIndex: 1000
          }}
        >
          <Fade in={showUpdateMessage} timeout={500}>
            <Box sx={{
              backgroundColor: "#DC3545",
              display: "inline-block",
              padding: "1vmin",
              paddingTop: "0.5vmin",
              paddingBottom: "0.5vmin",
              borderRadius: "10px",
              fontFamily: "Fira Code, serif",
              boxShadow: "2px 2px 2px dimgrey",
              margin: "0 auto",
            }}>
              <p style={{color: "#ffffff", margin: 0}}>Please choose at least ONE hobby!</p>
            </Box>
          </Fade>

          <Fade in={showAllSelectedMessage} timeout={500}>
            <Box sx={{
              backgroundColor: "#FFC107",
              display: "inline-block",
              padding: "1vmin",
              paddingTop: "0.5vmin",
              paddingBottom: "0.5vmin",
              borderRadius: "10px",
              fontFamily: "Fira Code, serif",
              boxShadow: "2px 2px 2px dimgrey",
              margin: "0 auto",
            }}>
              <p style={{color: "#000000", margin: 0}}>All hobbies are already selected!</p>
            </Box>
          </Fade>
        </Box>
      </Box>
    </Box>
  );
};