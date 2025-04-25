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

export const ProfilePageJohn = () => {
  return (
    <div className="profile-page-ziang">
      <div className="overlap-group-wrapper">
        <div className="overlap-group">
          <div className="content">

            <header className="header">
              <img className="IMG" alt="Profile" src={IMG64311} />
              <div className="text-column">
                <div>
                  <h2 className="text-wrapper">John Nguyen</h2>
                  <p className="supporting-text">
                  Hi! My name is John and I’m a junior Computer Science student at UB! I really enjoy the design aspect of CS and enjoy creating innovative projects with others! During my free time, I enjoy cooking, sitting on the couch, and exploring other creative mediums, such as scrapbooking, fashion, and graphic design!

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