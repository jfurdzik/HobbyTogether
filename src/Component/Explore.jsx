import React, { useState } from "react";
import {useNavigate} from "react-router-dom";
import { Box, Grid, Button, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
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
    setClickedButtons(updatedClickedButtons);
  };

    const handleNextClick = () => {
    // Navigate to the community page.
    navigate("/community");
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
        <h1 style={{ position: "relative", fontSize: "7vmin" }}>Explore</h1>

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

        <input
          id="goodButton"
          type="submit"
          value="Next"
          style={{ position: "absolute", bottom: "60px" }}
          className={styles.goodButton}
          onClick={handleNextClick}
        />
      </Box>
    </Box>
  );
};
