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
import "./style.css";

export const ProfilePageZiang = () => {
  return (
    <div className="profile-page-ziang">
      <div className="overlap-group-wrapper">
        <div className="overlap-group">
          <div className="content">
            <header className="header">
              <img className="IMG" alt="Profile" src={IMG64311} />
              <div className="text-column">
                <div>
                  <h2 className="text-wrapper">Ziang Chen</h2>
                  <p className="supporting-text">
                  Hey there! I'm Ziang Chen, an aspiring software engineer currently studying at the University at Buffalo. Ever since I was a kid, I was drawn to the nerdy and geeky characters in movies—the ones who were always the tech wizards or hackers. To me, they were the coolest, and I’ve always wanted to be just like them. Now, I'm working towards becoming that tech-savvy person I’ve always looked up to, bringing a little bit of that movie magic into real life.

                  </p>
                </div>
              </div>
            </header>
          </div>

        
        </div>
      </div>
    </div>
  );
};