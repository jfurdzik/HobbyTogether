import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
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
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import styles from "./styleguide.module.css";
import defaultCommunityImage from "./images/defaultCommunity.png";

export const CreateCommunity = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isSmall = useMediaQuery('(max-width:760px)');
  const fileInputRef = useRef(null);
  const location = useLocation();
  const isEditMode = location.state?.editMode === true;
  const communityToEdit = location.state?.community || null;
  
  const [communityName, setCommunityName] = useState("");
  const [communityDescription, setCommunityDescription] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [nameError, setNameError] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  
  useEffect(() => {
    if (isEditMode && communityToEdit) {
      setCommunityName(communityToEdit.name || "");
      setCommunityDescription(communityToEdit.description || "");
      if (communityToEdit.imageUrl && communityToEdit.imageUrl !== defaultCommunityImage) {
        setThumbnailPreview(communityToEdit.imageUrl);
      }
    }
  }, [isEditMode, communityToEdit]);
  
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
  
  const checkDuplicateName = (name, excludeId = null) => {
    try {
      const existingCommunitiesStr = localStorage.getItem("customCommunities");
      const existingCommunities = existingCommunitiesStr ? JSON.parse(existingCommunitiesStr) : [];
      
      return existingCommunities.some(community => 
        community.name.toLowerCase() === name.toLowerCase() && 
        (excludeId === null || community.id !== excludeId)
      );
    } catch (e) {
      console.error("Error checking duplicate name:", e);
      return false;
    }
  };
  
  const handleSubmit = async () => {
    setError(null);
    setNameError("");
    
    if (!communityName.trim()) {
      setNameError("Community name is required");
      return;
    }
    
    const trimmedName = communityName.trim();
    const isDuplicate = checkDuplicateName(
      trimmedName, 
      isEditMode ? communityToEdit?.id : null
    );
    
    if (isDuplicate) {
      setNameError("A community with this name already exists");
      return;
    }
    
    setLoading(true);
    
    const token = sessionStorage.getItem("token");
    const userID = sessionStorage.getItem("user");
    if (isEditMode && communityToEdit) {
      await updateCommunity(token, userID);
    } else {
      await createNewCommunity(token, userID);
    }
    
    setLoading(false);
    navigate("/community");
  };
  
  const createNewCommunity = async (token, userID) => {
    const communityId = `custom-${Date.now()}`;
    const imageUrl = thumbnailPreview || defaultCommunityImage;
    
    const newCommunity = {
      id: communityId,
      name: communityName.trim(),
      imageUrl: imageUrl,
      description: communityDescription.trim() || `This is the ${communityName.trim()} community page.`,
      creatorID: userID 
    };
    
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
            description: communityDescription.trim() || `This is the ${communityName.trim()} community page.`,
            creatorID: userID 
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
          const errorData = await response.json().catch(() => ({}));
          if (errorData.message && errorData.message.includes("duplicate")) {
            throw new Error("A community with this name already exists");
          } else {
            throw new Error("Server save failed: " + (errorData.message || response.statusText));
          }
        }
      } catch (err) {
        console.error("Error saving to server:", err);
        setError(err.message || "Error saving to server, falling back to local only");
        
        if (err.message && err.message.includes("already exists")) {
          setLoading(false);
          return;
        }
      }
    }
    
    try {
      const existingCommunitiesStr = localStorage.getItem("customCommunities");
      const existingCommunities = existingCommunitiesStr ? JSON.parse(existingCommunitiesStr) : [];
      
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
  };
  
  const updateCommunity = async (token, userID) => {
    if (!communityToEdit) return;
    
    const imageUrl = thumbnailPreview || defaultCommunityImage;
    
    const updatedCommunity = {
      ...communityToEdit,
      name: communityName.trim(),
      imageUrl: imageUrl,
      description: communityDescription.trim() || `This is the ${communityName.trim()} community page.`
    };
    
    if (token && userID && communityToEdit.serverId) {
      try {
        const postData = {
          content: communityName.trim(),
          attributes: {
            type: "community",
            imageUrl: imageUrl,
            communityId: communityToEdit.id,
            description: communityDescription.trim() || `This is the ${communityName.trim()} community page.`,
            creatorID: communityToEdit.creatorID || userID
          }
        };
        
        const apiUrl = `https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts/${communityToEdit.serverId}`;
        const response = await fetch(apiUrl, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
          },
          body: JSON.stringify(postData)
        });
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          if (errorData.message && errorData.message.includes("duplicate")) {
            setError("A community with this name already exists");
            setLoading(false);
            return;
          } else {
            console.error("Server update failed:", response.status, errorData);
            setError("Failed to update on server: " + (errorData.message || response.statusText));
          }
        }
      } catch (err) {
        console.error("Error updating community on server:", err);
        setError("Error updating on server: " + err.message);
        setLoading(false);
        return;
      }
    }
    
    try {
      const existingCommunitiesStr = localStorage.getItem("customCommunities");
      const existingCommunities = existingCommunitiesStr ? JSON.parse(existingCommunitiesStr) : [];
      
      const updatedCommunities = existingCommunities.map(community => {
        if (community.id === communityToEdit.id) {
          return updatedCommunity;
        }
        return community;
      });
      
      localStorage.setItem("customCommunities", JSON.stringify(updatedCommunities));
      sessionStorage.setItem("customCommunities", JSON.stringify(updatedCommunities));
    } catch (e) {
      console.error("Error updating community in local storage:", e);
      setError("Failed to update community. Please try again.");
      setLoading(false);
      return;
    }
  };
  
  const handleDeleteCommunity = () => {
    setDeleteDialogOpen(true);
  };
  
  const confirmDeleteCommunity = async () => {
    if (!communityToEdit) return;
    
    setDeleteLoading(true);
    
    const token = sessionStorage.getItem("token");
    const userID = sessionStorage.getItem("user");
    
    if (token && userID && communityToEdit.serverId) {
      try {
        const apiUrl = `https://webdev.cse.buffalo.edu/hci/api/api/altf4/posts/${communityToEdit.serverId}`;
        const response = await fetch(apiUrl, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
          }
        });
        
        if (!response.ok) {
          console.error("Server delete failed:", response.status);
        }
      } catch (err) {
        console.error("Error deleting community from server:", err);
      }
    }
    
    try {
      const existingCommunitiesStr = localStorage.getItem("customCommunities");
      const existingCommunities = existingCommunitiesStr ? JSON.parse(existingCommunitiesStr) : [];
      
      const updatedCommunities = existingCommunities.filter(community => 
        community.id !== communityToEdit.id
      );
      
      localStorage.setItem("customCommunities", JSON.stringify(updatedCommunities));
      sessionStorage.setItem("customCommunities", JSON.stringify(updatedCommunities));
      
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith('selectedHobbies_')) {
            const followedCommunitiesStr = localStorage.getItem(key);
            if (followedCommunitiesStr) {
              try {
                const followedItems = JSON.parse(followedCommunitiesStr);
                
                if (followedItems.length > 0 && typeof followedItems[0] === 'object') {
                  const filteredItems = followedItems.filter(item => 
                    !(item && item.id === communityToEdit.id)
                  );
                  
                  if (followedItems.length !== filteredItems.length) {
                    localStorage.setItem(key, JSON.stringify(filteredItems));
                    if (sessionStorage.getItem(key)) {
                      sessionStorage.setItem(key, JSON.stringify(filteredItems));
                    }
                    console.log(`Removed community from user's followed list by ID: ${key}`);
                  }
                } else {
                  const filteredCommunities = followedItems.filter(name => 
                    name.toLowerCase() !== communityToEdit.name.toLowerCase()
                  );
                  
                  if (followedItems.length !== filteredCommunities.length) {
                    localStorage.setItem(key, JSON.stringify(filteredCommunities));
                    if (sessionStorage.getItem(key)) {
                      sessionStorage.setItem(key, JSON.stringify(filteredCommunities));
                    }
                    console.log(`Removed community from user's followed list by name: ${key}`);
                  }
                }
              } catch (e) {
                console.error(`Error updating followed communities for ${key}:`, e);
              }
            }
          }
        }
      } catch (e) {
        console.error("Error updating followed communities:", e);
      }
    } catch (e) {
      console.error("Error deleting community from local storage:", e);
    }
    
    setDeleteLoading(false);
    setDeleteDialogOpen(false);
    
    navigate("/community");
  };
  
  const cancelDeleteCommunity = () => {
    setDeleteDialogOpen(false);
  };
  
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: isMobile ? "10px" : "20px",
        paddingBottom: isMobile ? "70px" : "0",
        background: "linear-gradient(-60deg, #c5c0d0, #d7cdf3, #ffffff, #e3d9f1)",
        backgroundSize: "400% 400%",
        animation: "moveGradient 15s linear infinite",
        "@keyframes moveGradient": {
          "0%": {
            backgroundPosition: "0% 50%"
          },
          "50%": {
            backgroundPosition: "100% 50%"
          },
          "100%": {
            backgroundPosition: "0% 50%"
          }
        }
      }}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "20px",
          background: "linear-gradient(135deg, #3a3d5d, #2c2e45)",
          padding: "16px 24px",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          borderBottom: "1px solid rgba(255,255,255,0.1)"
        }}
      >
        <IconButton 
          onClick={handleBack} 
          size={isMobile ? "small" : "medium"}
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
          <ArrowBackIcon />
        </IconButton>
        <Typography 
          variant="h5" 
          component="h1" 
          sx={{ 
            fontWeight: "bold",
            fontSize: isMobile ? "1.2rem" : "1.5rem",
            color: "#ffffff" 
          }}
        >
          {isEditMode ? "Edit Community" : "Create New Community"}
        </Typography>
        <Box sx={{ width: "40px" }} />
      </Box>
      
      {error && (
        <Alert 
          severity="error" 
          sx={{ 
            width: isMobile ? "100%" : "80%", 
            maxWidth: "600px", 
            mb: 2,
            backgroundColor: "rgba(255, 90, 90, 0.2)",
            color: "#ff5a5a",
            "& .MuiAlert-icon": {
              color: "#ff5a5a"
            }
          }}
        >
          {error}
        </Alert>
      )}
      
      <Paper 
        elevation={0}
        sx={{ 
          width: isMobile ? "100%" : "80%",
          maxWidth: "600px",
          padding: "24px",
          borderRadius: "16px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
          marginBottom: "24px",
          background: "linear-gradient(135deg, #323454, #242638)",
          color: "#e0e0e0",
          border: "1px solid rgba(187, 134, 252, 0.15)"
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
              borderRadius: "16px",
              overflow: "hidden",
              border: "2px dashed rgba(187, 134, 252, 0.3)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              transition: "all 0.3s ease",
              "&:hover": {
                borderColor: "rgba(187, 134, 252, 0.5)",
                backgroundColor: "rgba(255, 255, 255, 0.08)"
              }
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
                  color: "#bb86fc",
                  textAlign: "center",
                  padding: "10px"
                }}
                onClick={() => fileInputRef.current.click()}
              >
                <PhotoCameraIcon sx={{ fontSize: "40px", marginBottom: "8px" }} />
                <Typography variant="body2" sx={{ color: "#d0bfff" }}>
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
            sx={{ 
              marginBottom: "10px",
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
              },
              "& .MuiInputLabel-root": {
                color: "rgba(255, 255, 255, 0.7)"
              },
              "& .MuiInputLabel-root.Mui-focused": {
                color: "#bb86fc"
              },
              "& .MuiFormHelperText-root": {
                color: "#ff4081"
              }
            }}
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
            placeholder="Add a description for your community"
            helperText=""
            sx={{
              marginBottom: "10px",
              "& .MuiOutlinedInput-root": {
                color: "#e0e0e0",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                borderRadius: "12px",
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "rgba(187, 134, 252, 0.5)"
                },
                "&.Mui-focused": {
                  backgroundColor: "rgba(255, 255, 255, 0.05)"
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#bb86fc"
                },
                "& textarea": {
                  backgroundColor: "transparent",
                  color: "#e0e0e0",
                  "::placeholder": {
                    color: "#ffffff",
                    opacity: 1 // ensures it's fully white, not faded
                  }
                }
              },
              "& .MuiInputLabel-root": {
                color: "rgba(255, 255, 255, 0.7)"
              },
              "& .MuiInputLabel-root.Mui-focused": {
                color: "#bb86fc"
              },
              "& .MuiFormHelperText-root": {
                color: "#ff4081"
              }
            }}
            disabled={loading}
          />
          
          <Typography variant="body2" sx={{ alignSelf: "flex-start", color: "rgba(255,255,255,0.5)" }}>
            {thumbnailPreview ? "Thumbnail uploaded" : "A default thumbnail will be used if none is uploaded"}
          </Typography>
          
          <Box 
            sx={{ 
              display: "flex", 
              justifyContent: "space-between", 
              width: "100%",
              marginTop: "20px",
              gap: "10px",
              flexDirection: isSmall ? "column" : "row"
            }}
          >
            <Button 
              variant="outlined" 
              onClick={handleBack}
              sx={{ 
                borderRadius: "24px",
                padding: "8px 16px",
                borderColor: "rgba(255,255,255,0.3)",
                color: "#e0e0e0",
                "&:hover": {
                  borderColor: "rgba(255,255,255,0.5)",
                  backgroundColor: "rgba(255,255,255,0.05)"
                }
              }}
              disabled={loading}
            >
              Cancel
            </Button>
            
            {isEditMode && (
              <Button 
                variant="outlined" 
                color="error"
                onClick={handleDeleteCommunity}
                sx={{ 
                  borderRadius: "24px",
                  padding: "8px 16px",
                  borderColor: "#cf6679",
                  color: "#cf6679",
                  "&:hover": {
                    borderColor: "#cf6679",
                    backgroundColor: "rgba(207, 102, 121, 0.1)"
                  }
                }}
                disabled={loading}
                startIcon={<DeleteIcon />}
              >
                Delete
              </Button>
            )}
            
            <Button 
              variant="contained" 
              onClick={handleSubmit}
              sx={{ 
                backgroundColor: "#5BFE63",
                color: "#000",
                borderRadius: "24px",
                padding: "8px 24px",
                fontWeight: 600,
                "&:hover": {
                  backgroundColor: "#4ACD50",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 14px rgba(91, 254, 99, 0.5)",
                }
              }}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                isEditMode ? "Update Community" : "Create Community"
              )}
            </Button>
          </Box>
        </Box>
      </Paper>
      
      <Dialog
        open={deleteDialogOpen}
        onClose={cancelDeleteCommunity}
        aria-labelledby="delete-dialog-title"
        PaperProps={{
          sx: {
            backgroundColor: "#323454",
            color: "#e0e0e0",
            borderRadius: "16px",
            boxShadow: "0 12px 32px rgba(0,0,0,0.4)",
            border: "1px solid rgba(255,255,255,0.05)"
          }
        }}
      >
        <DialogTitle id="delete-dialog-title" sx={{ color: "#ff4081" }}>
          Delete Community
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#e0e0e0" }}>
            Are you sure you want to delete this community? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={cancelDeleteCommunity} 
            disabled={deleteLoading}
            sx={{
              color: "#e0e0e0",
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.05)"
              }
            }}
          >
            Cancel
          </Button>
          <Button 
            onClick={confirmDeleteCommunity} 
            color="error"
            disabled={deleteLoading}
            startIcon={deleteLoading ? <CircularProgress size={20} /> : <DeleteIcon />}
            sx={{
              color: "#cf6679",
              "&:hover": {
                backgroundColor: "rgba(207, 102, 121, 0.1)"
              }
            }}
          >
            {deleteLoading ? "Deleting..." : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};