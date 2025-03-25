import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import { Box, Grid, Button, Typography, Fade } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import styles from "./explore.module.css";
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
  const imageUrls = [
    volleyIcon, // Replace with your own image URLs
    basketIcon,
    musicIcon,
    videoGameIcon,
    bookIcon,
    movieIcon,
    iceSkateIcon,
      pilatesIcon,
      knitIcon
  ];

  const navigate = useNavigate();

  const hobbyOrder = ["Volleyball", "Basketball", "Music", "Video Games", "Reading", "Movies", "Ice Skating", "Pilates", "Knitting"];

  // State to track which button has been clicked
  const [clickedButtons, setClickedButtons] = useState(Array(imageUrls.length).fill(false));

  const handleButtonClick = (index) => {
    const updatedClickedButtons = [...clickedButtons];
    updatedClickedButtons[index] = !updatedClickedButtons[index]; // Toggle clicked state
    setClickedButtons(() => updatedClickedButtons);
  };


    const handleNextClick = () => {
    // Navigate to the community page.
        if (!loggedIn){
            navigate("/");
        }
        else if(clickedButtons.includes(true)){
            navigate("/community");
        }
        else{
            setShowUpdateMessage(true);
            setTimeout(() => setShowUpdateMessage(false), 3000); // Hide after 3 seconds

        }

  };

    const [showUpdateMessage, setShowUpdateMessage] = useState(false);


    // Check if user is logged in
    const token = sessionStorage.getItem("token");
    const userID = sessionStorage.getItem("user");
    const [loggedIn, setLoggedIn] = useState(false);

    useEffect(() => {
        if (!token || !userID) {
      setLoggedIn(() => false);
    }
    else{
        setLoggedIn(() => true);
    }
    }, []);


  return (
      <Box sx = {{display: "flex", flexDirection: "column", position:"relative", height: "100%", width: "85%", left: "15%", justifyContent: "center"}}>
    <Box
      sx={{
        position: "relative",
        backgroundColor: "white",
        width: "92%",
          left: "3%",
        alignItems: "center",
        justifyContent: "space-around",
        display: "flex",
          flexDirection: "column",
          overflowY: "auto",
      }}
    >
      <Box
        sx={{
          position: "relative",
          backgroundColor: "#f5f5f5",
          width: "90%",
          margin: "20px",
          boxShadow: "4px 4px 4px #d4d4d4",
          borderRadius: "10px",
          display: "flex",
            flexDirection: "column",
          justifyContent: "center",
            alignItems: "center"
        }}
      >
        <h1 style={{ position: "relative", fontSize: "7vmin"}}>Explore Hobbies</h1>

        <Box
          sx={{

            position: "relative",
            backgroundColor: "#dfdede",
            width: "90%",
            boxShadow: "4px 4px 4px #d4d4d4",
            borderRadius: "10px",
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
                key={index}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column", // Align label beneath the button
                    flexWrap: "wrap"
                }}
              >
                <Button
                  onClick={() => handleButtonClick(index)} // Handle click
                  sx={{
                    width: "7vw", // Set circle width
                    aspectRatio: "1",
                    borderRadius: "50%", // Make the button a circle
                    backgroundImage: `url(${url})`, // Set background image
                    backgroundSize: "cover", // Ensure the image covers the button area
                    backgroundPosition: "center", // Center the image in the button
                      backgroundColor: "white",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                      margin: "1vmin",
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
                          <p style={{color: "#ffffff"}}>Please choose at least ONE hobby!.</p>
                      </Box>
                      </Fade>

        <input
          id="goodButton"
          type="submit"
          value={loggedIn ? "Next" : "Log In to Explore!"}
          style={{position: "relative", display: "inline-flex", maxWidth: "40vmin", margin: "5vh"}}
          className={styles.goodButton}
          onClick={handleNextClick}
        />
      </Box>
    </Box>
      </Box>
  );
};
