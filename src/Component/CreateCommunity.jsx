import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Box, 
  TextField, 
  Button, 
  Typography, 
  IconButton, 
  Card, 
  CardMedia, 
  Divider,
  useMediaQuery,
  useTheme,
  CircularProgress,
  Alert
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import CloseIcon from "@mui/icons-material/Close";
import styles from "./styleguide.module.css";
import defaultCommunityImage from "./images/defaultCommunity.png";

export const CreateCommunity = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const fileInputRef = useRef(null);
  
  const [communityName, setCommunityName] = useState("");
  const [communityDescription, setCommunityDescription] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [nameError, setNameError] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const handleBack = () => {
    navigate(-1);
  };
  
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setThumbnail(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setThumbnailPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleRemoveImage = () => {
    setThumbnail(null);
    setThumbnailPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };
  
  const handleSubmit = async () => {
    if (!communityName.trim()) {
      setNameError("Community name is required");
      return;
    }
    
    setLoading(true);
    setError(null);
    
    const communityId = `custom-${Date.now()}`;
    const imageUrl = thumbnailPreview || defaultCommunityImage;
    
    const newCommunity = {
      id: communityId,
      name: communityName.trim(),
      imageUrl: imageUrl,
      description: communityDescription.trim() || `This is the ${communityName.trim()} community page.`
    };
    
    const token = sessionStorage.getItem("token");
    const userID = sessionStorage.getItem("user");
    let serverSaveSuccessful = false;
    
    if (token && userID) {
      try {
        const postData = {
          authorID: parseInt(userID),
          content: communityName.trim(),
          attributes: {
            type: "community",
            imageUrl: imageUrl,
            communityId: communityId,
            description: communityDescription.trim() || `This is the ${communityName.trim()} community page.`
          }
        };
        
        const apiUrl = "https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts";
        const response = await fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
          },
          body: JSON.stringify(postData)
        });
        
        if (response.ok) {
          const serverResponse = await response.json();
          newCommunity.serverId = serverResponse.id;
          serverSaveSuccessful = true;
        } else {
          throw new Error("Server save failed");
        }
      } catch (err) {
        console.error("Error saving to server, falling back to local only:", err);
      }
    }
    
    try {
      const existingCommunitiesStr = localStorage.getItem("customCommunities");
      const existingCommunities = existingCommunitiesStr ? JSON.parse(existingCommunitiesStr) : [];
      
      if (existingCommunities.some(c => c.name === newCommunity.name)) {
        setError("A community with this name already exists");
        setLoading(false);
        return;
      }
      
      const updatedCommunities = [...existingCommunities, newCommunity];
      localStorage.setItem("customCommunities", JSON.stringify(updatedCommunities));
      sessionStorage.setItem("customCommunities", JSON.stringify(updatedCommunities));
    } catch (e) {
      console.error("Error saving to local storage:", e);
      
      if (!serverSaveSuccessful) {
        setError("Failed to save community. Please try again.");
        setLoading(false);
        return;
      }
    }
    
    setLoading(false);
    navigate("/community");
  };
  
  return (
    <Box
      sx={{
        backgroundColor: "white",
        minHeight: "100vh",
        width: isMobile ? "100%" : "92%",
        marginLeft: isMobile ? 0 : "120px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: isMobile ? "10px" : "20px",
      }}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        <IconButton onClick={handleBack} size={isMobile ? "small" : "medium"}>
          <ArrowBackIcon />
        </IconButton>
        <Typography 
          variant="h5" 
          component="h1" 
          sx={{ 
            fontWeight: "bold",
            fontSize: isMobile ? "1.2rem" : "1.5rem" 
          }}
        >
          Create New Community
        </Typography>
        <Box sx={{ width: "40px" }} />
      </Box>
      
      <Divider sx={{ width: "100%", marginBottom: "20px" }} />
      
      {error && (
        <Alert 
          severity="error" 
          sx={{ width: isMobile ? "100%" : "80%", maxWidth: "600px", mb: 2 }}
        >
          {error}
        </Alert>
      )}
      
      <Card 
        sx={{ 
          width: isMobile ? "100%" : "80%",
          maxWidth: "600px",
          padding: "20px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          borderRadius: "10px",
        }}
      >
        <Box 
          sx={{ 
            display: "flex", 
            flexDirection: "column", 
            alignItems: "center",
            gap: "20px" 
          }}
        >
          <Box 
            sx={{ 
              position: "relative",
              width: "150px",
              height: "150px",
              borderRadius: "10px",
              overflow: "hidden",
              border: "2px dashed #ccc",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {thumbnailPreview ? (
              <>
                <CardMedia
                  component="img"
                  image={thumbnailPreview}
                  alt="Community thumbnail"
                  sx={{ 
                    width: "100%", 
                    height: "100%", 
                    objectFit: "cover" 
                  }}
                />
                <IconButton
                  sx={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    backgroundColor: "rgba(0,0,0,0.5)",
                    color: "white",
                    "&:hover": { backgroundColor: "rgba(0,0,0,0.7)" },
                    padding: "4px",
                  }}
                  onClick={handleRemoveImage}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </>
            ) : (
              <Box 
                sx={{ 
                  display: "flex", 
                  flexDirection: "column", 
                  alignItems: "center",
                  cursor: "pointer",
                  color: "#666",
                  textAlign: "center",
                  padding: "10px"
                }}
                onClick={() => fileInputRef.current.click()}
              >
                <PhotoCameraIcon sx={{ fontSize: "40px", marginBottom: "8px" }} />
                <Typography variant="body2">
                  Click to upload thumbnail
                </Typography>
              </Box>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: "none" }}
            />
          </Box>
          
          <TextField
            label="Community Name"
            variant="outlined"
            fullWidth
            value={communityName}
            onChange={(e) => {
              setCommunityName(e.target.value);
              if (e.target.value.trim()) setNameError("");
            }}
            error={!!nameError}
            helperText={nameError || ""}
            sx={{ marginBottom: "10px" }}
            disabled={loading}
          />
          
          <TextField
            label="Community Description"
            variant="outlined"
            fullWidth
            multiline
            rows={4}
            value={communityDescription}
            onChange={(e) => setCommunityDescription(e.target.value)}
            placeholder="Add a description for your community... (optional)"
            sx={{ marginBottom: "10px" }}
            disabled={loading}
          />
          
          <Typography variant="body2" color="text.secondary" sx={{ alignSelf: "flex-start" }}>
            {thumbnailPreview ? "Thumbnail uploaded" : "A default thumbnail will be used if none is uploaded"}
          </Typography>
          
          <Box 
            sx={{ 
              display: "flex", 
              justifyContent: "space-between", 
              width: "100%",
              marginTop: "20px" 
            }}
          >
            <Button 
              variant="outlined" 
              onClick={handleBack}
              sx={{ 
                borderRadius: "20px",
                padding: "8px 16px" 
              }}
              disabled={loading}
            >
              Cancel
            </Button>
            
            <Button 
              variant="contained" 
              onClick={handleSubmit}
              sx={{ 
                backgroundColor: "#4CAF50",
                borderRadius: "20px",
                padding: "8px 16px",
                "&:hover": {
                  backgroundColor: "#388E3C"
                }
              }}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Create Community"
              )}
            </Button>
          </Box>
        </Box>
      </Card>
    </Box>
  );
};