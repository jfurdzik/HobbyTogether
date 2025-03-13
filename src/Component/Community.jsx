import IconButton from "@mui/material/IconButton";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import accountCircle from "../pages/community_page/assets/account-circle.svg";
import icon from "../pages/community_page/assets/icon.svg";
import notifications from "../pages/community_page/assets/notifications.svg"
import styles from "../pages/community_page/community.module.css";
import guidestyles from "./styleguide.module.css";

export const Community = () => {
  const navigate = useNavigate();
  
  const handleTopicClick = (topicName) => {
    navigate(`/topic/${topicName.toLowerCase().replace(/\s+/g, '-')}`);
  };

  const handleExploreClick = () => {
    navigate('/explore');
  }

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
                "Video games",
                "Movies",
                "Reading",
                "Ice Skating",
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
                          backgroundImage: `url("/api/placeholder/${96}/${96}")`,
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
                  <div
                      key={index}
                      className={styles["item-2"]}
                      onClick={() => handleTopicClick(name)}
                      style={{
                        cursor: "pointer",
                        backgroundColor: `hsl(${index * 50 + 140}, 70%, 60%)`,
                        backgroundImage: `url("/api/placeholder/${400}/${221}")`,
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "cover",
                      }}
                  >
                    <span className={styles.label}>{name}</span>
                  </div>
              ))}
            </div>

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
          </section>
        </main>
      </div>
  );
};