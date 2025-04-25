import IconButton from "@mui/material/IconButton";
import React from "react";
import IMG64311 from './assets/profilepic.jpg';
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

export const ProfilePageJen = () => {
  return (
    <div className="profile-page-ziang">
      <div className="overlap-group-wrapper">
        <div className="overlap-group">
          <div className="content">

            <header className="header">
              <img className="IMG" alt="Profile" src={IMG64311} />
              <div className="text-column">
                <div>
                  <h2 className="text-wrapper">Jennifer Furdzik</h2>
                  <p className="supporting-text">
                  I’m Jen, a computer science junior in the BS/MS program at UB. I love building things and solving problems, which is what draws me to CS. I currently have an internship with M&T Bank this summer. In my free time, I enjoy craft hobbies such as crochet, jewelry making, sewing, embroidery, and knitting. I also love to read books and to cook new foods. My favorite food is cheese :). I also like playing the alto saxophone and am in the pep band at UB. Fun fact: I am half Chinese!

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