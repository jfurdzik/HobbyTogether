import React, {useEffect, useState, useRef} from "react";
import {useNavigate} from "react-router-dom";
import { Box, Grid, Button, Typography, Fade } from "@mui/material";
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

export const Explore = () => {
  const navigate = useNavigate();
  
  // Define constants
  const imageUrls = [
    volleyIcon, basketIcon, musicIcon, videoGameIcon, bookIcon, 
    movieIcon, iceSkateIcon, pilatesIcon, knitIcon
  ];
  
  const hobbyOrder = [
    "Volleyball", "Basketball", "Music", "Video Games", "Reading", 
    "Movies", "Ice Skating", "Pilates", "Knitting"
  ];
  
  // State variables
  const [clickedButtons, setClickedButtons] = useState(Array(imageUrls.length).fill(false));
  const [showUpdateMessage, setShowUpdateMessage] = useState(false);
  const [showAllSelectedMessage, setShowAllSelectedMessage] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  
  // Refs
  const initialMount = useRef(true);
  
  // Get user auth info
  const token = sessionStorage.getItem("token");
  const userID = sessionStorage.getItem("user");

  // Check if user is logged in
  useEffect(() => {
    setLoggedIn(token && userID ? true : false);
  }, [token, userID]);

  // Load saved selections ONLY once when component mounts
  useEffect(() => {
    if (initialMount.current && token && userID) {
      initialMount.current = false; // Mark as no longer initial mount
      const savedSelections = sessionStorage.getItem(`selectedHobbies_${userID}`);
      if (savedSelections) {
        try {
          const parsed = JSON.parse(savedSelections);
          // Convert the array of hobby names to array of booleans
          const newClickedButtons = hobbyOrder.map(hobby => parsed.includes(hobby));
          setClickedButtons(newClickedButtons);
        } catch (e) {
          console.error("Error parsing saved hobbies", e);
        }
      }
    }
  }, []);

  // Event handlers
  const handleButtonClick = (index) => {
    setClickedButtons(prevState => {
      const newState = [...prevState];
      newState[index] = !newState[index];
      return newState;
    });
  };

  const handleRandomSelection = () => {
    setClickedButtons(prevState => {
      // Get indexes of hobbies that aren't already selected
      const unselectedIndexes = prevState
        .map((selected, index) => selected ? -1 : index)
        .filter(index => index !== -1);
      
      // If all hobbies are already selected, show message and return current state
      if (unselectedIndexes.length === 0) {
        setShowAllSelectedMessage(true);
        setTimeout(() => setShowAllSelectedMessage(false), 3000); // Hide after 3 seconds
        return prevState;
      }
      
      // Select a random hobby from unselected ones
      const randomUnselectedIndex = Math.floor(Math.random() * unselectedIndexes.length);
      const hobbyToSelect = unselectedIndexes[randomUnselectedIndex];
      
      // Create new array with the additional selection
      const newSelection = [...prevState];
      newSelection[hobbyToSelect] = true;
      
      return newSelection;
    });
  };
  
  const handleClearAll = () => {
    setClickedButtons(Array(imageUrls.length).fill(false));
  };

  const handleNextClick = () => {
    // Save selected hobbies to session storage with user ID
    if (loggedIn && userID) {
      const selectedHobbies = clickedButtons
        .map((selected, index) => selected ? hobbyOrder[index] : null)
        .filter(hobby => hobby !== null);
      
      sessionStorage.setItem(`selectedHobbies_${userID}`, JSON.stringify(selectedHobbies));
    }
    
    // Navigate to the community page.
    if (!loggedIn) {
      navigate("/");
    } else if (clickedButtons.includes(true)) {
      navigate("/community");
    } else {
      setShowUpdateMessage(true);
      setTimeout(() => setShowUpdateMessage(false), 3000); // Hide after 3 seconds
    }
  };

  return (
    <Box
      sx={{
        position: "relative",
        backgroundColor: "white",
        minHeight: "120vh",
        width: "92%",
        left: "120px",
        alignItems: "center",
        justifyContent: "space-around",
        display: "flex",
        overflowY: "auto",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          backgroundColor: "#f5f5f5",
          minHeight: "110vh",
          width: "80%",
          margin: "20px",
          boxShadow: "4px 4px 4px #d4d4d4",
          borderRadius: "10px",
          display: "flex",
          justifyContent: "center",
          top: "20px",
        }}
      >
        <h1 style={{ position: "relative", fontSize: "7vmin" }}>Explore Hobbies</h1>

        <Box
          sx={{
            position: "absolute",
            backgroundColor: "#dfdede",
            height: "65%",
            width: "95%",
            boxShadow: "4px 4px 4px #d4d4d4",
            borderRadius: "10px",
            bottom: "145px",
          }}
        >
          <Grid
            container
            spacing={3.5} // Spacing between the circle buttons
            sx={{
              marginTop: "1vh",
              width: "104%", // Set the grid container width
              justifyContent: "center", // Center the grid container
            }}
          >
            {imageUrls.map((url, index) => (
              <Grid
                item
                xs={4} // 3 items per row (using 12 grid units in total)
                key={index}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column", // Align label beneath the button
                }}
              >
                <Button
                  onClick={() => handleButtonClick(index)} // Handle click
                  sx={{
                    width: "100px", // Set circle width
                    height: "100px", // Set circle height
                    borderRadius: "50%", // Make the button a circle
                    backgroundImage: `url(${url})`, // Set background image
                    backgroundSize: "cover", // Ensure the image covers the button area
                    backgroundPosition: "center", // Center the image in the button
                    backgroundColor: "white",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    boxShadow: 3, // Optional: adds shadow for better visibility
                    opacity: clickedButtons[index] ? 0.5 : 1, // Apply fade effect when clicked
                    transition: "opacity 0.3s ease", // Smooth transition for fade effect
                    "&:hover": {
                      backgroundColor: "rgba(0, 0, 0, 0.3)", // Optional: change color on hover
                    },
                  }}
                >
                  {clickedButtons[index] && (
                    <CheckIcon sx={{ color: "white", fontSize: "30px" }} />
                  )}
                </Button>
                <Typography variant="caption" sx={{ marginTop: 1 }}>
                  {hobbyOrder[index]}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Random Selection Button */}
        <Button
          onClick={handleRandomSelection}
          startIcon={<ShuffleIcon />}
          variant="contained"
          sx={{
            position: "absolute",
            bottom: "110px",
            right: "30px",
            backgroundColor: "#5D93E1",
            color: "white",
            padding: "8px 16px",
            fontSize: "16px",
            "&:hover": {
              backgroundColor: "#4A75B3",
            }
          }}
        >
          Add Random Hobby
        </Button>
        
        {/* Clear All Button */}
        <Button
          onClick={handleClearAll}
          startIcon={<ClearAllIcon />}
          variant="contained"
          sx={{
            position: "absolute",
            bottom: "110px",
            left: "30px",
            backgroundColor: "#E15D5D",
            color: "white",
            padding: "8px 16px",
            fontSize: "16px",
            "&:hover": {
              backgroundColor: "#B34A4A",
            }
          }}
        >
          Clear All
        </Button>

        <Fade in={showUpdateMessage} timeout={500}>
          <Box sx={{
              backgroundColor: "#DC3545",
              display: "inline-block",
              padding: "1vmin",
              paddingTop: "0.5vmin",
              paddingBottom: "0.5vmin",
              borderRadius: "10px",
              marginTop: "10vh",
              position: "absolute",
              fontFamily: "Fira Code, serif",
              transition: "ease-in-out",
              boxShadow: "2px 2px 2px dimgrey",
              bottom: "8vh",
              zIndex: "200",
          }}>
              <p style={{color: "#ffffff"}}>Please choose at least ONE hobby!</p>
          </Box>
        </Fade>

        {/* Message for when all hobbies are selected */}
        <Fade in={showAllSelectedMessage} timeout={500}>
          <Box sx={{
              backgroundColor: "#FFC107",
              display: "inline-block",
              padding: "1vmin",
              paddingTop: "0.5vmin",
              paddingBottom: "0.5vmin",
              borderRadius: "10px",
              marginTop: "10vh",
              position: "absolute",
              fontFamily: "Fira Code, serif",
              transition: "ease-in-out",
              boxShadow: "2px 2px 2px dimgrey",
              bottom: "8vh",
              zIndex: "200",
          }}>
              <p style={{color: "#000000"}}>All hobbies are already selected!</p>
          </Box>
        </Fade>

        <input
          id="goodButton"
          type="submit"
          value={loggedIn ? "Next" : "Log In to Explore!"}
          style={{ position: "absolute", bottom: "60px" }}
          className={styles.goodButton}
          onClick={handleNextClick}
        />
      </Box>
    </Box>
  );
};