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

export const ProfilePageMirna = () => {
  return (
    <div className="profile-page-ziang">
      <div className="overlap-group-wrapper">
        <div className="overlap-group">
          <div className="content">

            <header className="header">
              <img className="IMG" alt="Profile" src={IMG64311} />
              <div className="text-column">
                <div>
                  <h2 className="text-wrapper">Mirna Ahmed</h2>
                  <p className="supporting-text">
                  Hi! I am Mirna, I am a computer science junior at UB. I love Art and drawing, which made me decide to go for software engineering to use code with art. I am currently an intern at Quattron Kids as front-end developer. I also love kickboxing, weightlifting, and jewelry making. I am currently the president of IBM Z club, and I am working on getting an internship at IBM soon. I am half Egyptian, half Turkish. I know 4 languages and yes I don’t know Turkish :), I know Arabic, French, English, and Korean.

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