import IconButton from "@mui/material/IconButton";
import React from "react";
import IMG64311 from './assets/image.jpg';
import icon2 from "./assets/icon-2.svg";
import icon3 from "./assets/icon-3.svg";
import icon4 from "./assets/icon-4.svg";
import icon5 from "./assets/icon-5.svg";
import icon from "./assets/icon.svg";
import icons from "./assets/icons.svg";
import image from "./assets/image.png";
import image1 from "./assets/image1.svg";
import lock from "./assets/lock.svg";
import more from "./assets/more.svg";
import star from "./assets/star.svg";
import styles from "../profilePage.module.css";

export const ProfilePageJohn = () => {
  return (
    <div className={styles.page}>
        <div className={styles.header}>Meet the Team</div>

              <div className={styles.profileContainer}>
                  <div className={styles.picName}>
                  <img className= {styles.profilePic} alt="Profile" src={IMG64311} />
                  <text className={styles.name}>John Nguyen</text>
                  </div>
                  <p className={styles.description}>
                  Hi! My name is John and I’m a junior Computer Science student at UB! I really enjoy the design aspect of CS and enjoy creating innovative projects with others! During my free time, I enjoy cooking, sitting on the couch, and exploring other creative mediums, such as scrapbooking, fashion, and graphic design!

                  </p>
              </div>
    </div>
  );
};