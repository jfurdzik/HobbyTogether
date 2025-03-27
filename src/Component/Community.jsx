import IconButton from "@mui/material/IconButton";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import accountCircle from "../pages/community_page/assets/account-circle.svg";
import icon from "../pages/community_page/assets/icon.svg";
import notifications from "../pages/community_page/assets/notifications.svg"
import styles from "../pages/community_page/community.module.css";

//John
import volleyIcon from "./images/volleyball.png";
import basketIcon from "./images/basketball.png";
import musicIcon from "./images/music.png";
import bookIcon from "./images/book.png";
import movieIcon from "./images/movie.png";
import videoGameIcon from "./images/videoGame.png";
import iceSkateIcon from "./images/iceSkate.png";
import knitIcon from "./images/knit.png";
import pilatesIcon from "./images/pilates.png";

export const Community = () => {
  const navigate = useNavigate();
  const [followedCommunities, setFollowedCommunities] = useState([]);
  
  // Get current user ID from session storage
  const currentUserID = sessionStorage.getItem("user");
  const token = sessionStorage.getItem("token");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Check login status
  useEffect(() => {
    setIsLoggedIn(token && currentUserID ? true : false);
  }, [token, currentUserID]);

  // Load the followed communities from sessionStorage when the component mounts
  useEffect(() => {
    if (currentUserID) {
      const savedSelections = sessionStorage.getItem(`selectedHobbies_${currentUserID}`);
      if (savedSelections) {
        try {
          const parsed = JSON.parse(savedSelections);
          setFollowedCommunities(parsed);
        } catch (e) {
          console.error("Error parsing saved hobbies", e);
        }
      }
    }
  }, []); // No dependencies needed as currentUserID won't change during component lifecycle

  const handleTopicClick = (topicName) => {
    navigate(`/topic/${topicName.toLowerCase().replace(/\s+/g, '-')}`);
  };

  const handleExploreClick = () => {
    navigate('/explore');
  }

  //John Added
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

  return (
      <div className={styles.content}>
        <header className={styles["top-app-bar"]}>
          <div className={styles["leading-trailing"]}>
            <IconButton color="default" size="medium">
              <div className={styles.container}>
                <div className={styles["state-layer"]}>
                  <img className={styles.img} alt="Account" src={accountCircle}/>
                </div>
              </div>
            </IconButton>
            <div className={styles["trailing-icon"]}>
              <IconButton color="default" size="medium">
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
              <IconButton color="default" size="medium">
                <div className={styles.container}>
                  <div className={styles["state-layer"]}>

                  </div>
                </div>
              </IconButton>
            </div>
          </div>
          <h1 className={styles.headline}>Welcome!</h1>
        </header>

        <main className={styles.home}>
          <section className={styles.section}>
            <div className={styles["title-header"]}>
              <h2 className={styles.title}>Explore More Communities</h2>
              <div className={styles.avatar}/>
              <IconButton color="default" size="medium" onClick={handleExploreClick}>
                <div className={styles.container}>
                  <div className={styles["state-layer"]}>
                    <img className={styles.img} alt="More options" src={icon}/>
                  </div>
                </div>
              </IconButton>
            </div>

            <div className={styles.carousel}>
              {[
                "Volleyball",
                "Basketball",
                "Music",
                "Video Games",
                "Movies",
                "Reading",
                "Ice Skating",
                "Pilates",
                "Knitting"
              ].map((name, index) => (
                  <div
                      key={index}
                      className={styles.item}
                      onClick={() => handleTopicClick(name)}
                      style={{cursor: 'pointer'}}
                  >
                    <div
                        className={styles["image-wrapper"]}
                        style={{
                          backgroundColor: `hsl(${index * 40}, 70%, 60%)`,
                          backgroundImage: `url(${imageUrls[name]})`,
                          backgroundPosition: 'center',
                          backgroundRepeat: 'no-repeat'
                        }}
                    >
                      <div className={`image image-${index + 1}`}/>
                    </div>
                    <span className={styles.label}>{name}</span>
                  </div>
              ))}
            </div>
          </section>

          {/* Only show Recommended section when logged in */}
          {isLoggedIn && (
            <section className={styles["section-2"]}>
              <div className={styles["title-header-2"]}>
                <h2 className={styles["title-2"]}>Recommended for you</h2>
                <IconButton color="default" size="medium">
                  <div className={styles.container}>
                    <div className={styles["state-layer"]}>
                      <img className={styles.img} alt="More options" src={icon}/>
                    </div>
                  </div>
                </IconButton>
              </div>

              <div className={styles["carousel-2"]}>
                {["Pilates", "Knitting"].map((name, index) => (
                    <div style={{display: "flex", flexDirection: "column", width: "100%"}}>
                      <div
                          key={index}
                          className={styles["item-2"]}
                          onClick={() => handleTopicClick(name)}
                          style={{
                            cursor: "pointer",
                            backgroundColor: `hsl(${index * 50 + 140}, 70%, 60%)`,
                            backgroundImage: `url(${imageUrls[name]})`,
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                            backgroundSize: "cover",
                          }}
                      >
                      </div>
                      <span className={styles.label}>{name}</span>
                    </div>
                ))}
              </div>
            </section>
          )}

          {/* Communities You Follow Section - only shown when logged in */}
          {isLoggedIn && followedCommunities.length > 0 && (
            <section className={styles.section} style={{ marginTop: "30px" }}>
              <div className={styles["title-header"]}>
                <h2 className={styles.title}>Communities you follow</h2>
                <div className={styles.avatar}/>
                <IconButton color="default" size="medium" onClick={handleExploreClick}>
                  <div className={styles.container}>
                    <div className={styles["state-layer"]}>
                      <img className={styles.img} alt="Manage followed" src={icon}/>
                    </div>
                  </div>
                </IconButton>
              </div>

              <div className={styles.carousel}>
                {followedCommunities.map((name, index) => (
                  <div
                    key={name}
                    className={styles.item}
                    onClick={() => handleTopicClick(name)}
                    style={{cursor: 'pointer'}}
                  >
                    <div
                      className={styles["image-wrapper"]}
                      style={{
                        backgroundColor: `hsl(${index * 40 + 180}, 70%, 60%)`,
                        backgroundImage: `url(${imageUrls[name]})`,
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                      }}
                    >
                      <div className={`image image-${index + 1}`}/>
                    </div>
                    <span className={styles.label}>{name}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className={styles.frame}>
            <div className={styles.details}>
              <div className={styles["text-content"]}>


              </div>
            </div>
            <div className={styles["details-2"]}/>
            <div className={styles["text-content-wrapper"]}>
              <div className={styles["text-content"]}>


              </div>
            </div>
            <div className={styles["details-3"]}/>
          </div>
        </main>
      </div>
  );
};