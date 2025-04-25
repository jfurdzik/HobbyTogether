import IconButton from "@mui/material/IconButton";
import React from "react";
import IMG64311 from './assets/img-6431-1.png';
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

export const ProfilePageEric = () => {
  return (
    <div className="profile-page-eric">
      <div className="overlap-group-wrapper">
        <div className="overlap-group">
          <div className="content">

            <header className="header">
              <img className="IMG" alt="Profile" src={IMG64311} />
              <div className="text-column">
                <div>
                  <h2 className="text-wrapper">Eric Conroy</h2>
                  <p className="supporting-text">
                    Hey, my name’s Eric and I am currently studying computer
                    science at UB. When I am not in front of my computer screen
                    (around 90% of my day) you can find me in the gym trying to
                    counteract all the sitting I do elsewhere. Other interests
                    of mine include hiking when the weather cooperates, trying
                    new restaurants in the surrounding area, and forever trying
                    to expand my Steam game library.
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