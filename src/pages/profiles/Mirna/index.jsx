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
            <nav className="top-app-bar">
              <IconButton color="default" size="medium">
                <div className="container">
                  <div className="state-layer">
                    <img className="img" alt="Back" src={icon2} />
                  </div>
                </div>
              </IconButton>
              <h1 className="headline">Home</h1>
              <div className="trailing-icon">
                <IconButton color="default" size="medium">
                  <div className="container">
                    <div className="state-layer">
                      <img className="img" alt="Search" src={icon4} />
                    </div>
                  </div>
                </IconButton>
                <IconButton color="default" size="medium">
                  <div className="container">
                    <div className="state-layer">
                      <img className="img" alt="More options" src={icon3} />
                    </div>
                  </div>
                </IconButton>
              </div>
            </nav>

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

          <div className="chrome-browser-bar">
            <img className="icons" alt="Browser icons" src={icons} />
            <div className="address-bar">
              <div className="URL">
                <img className="lock" alt="Lock" src={lock} />
                <span className="text">www.altf4.com/profile/ziang_chen</span>
              </div>
              <img className="star" alt="Bookmark" src={star} />
            </div>
            <div className="avatar">
              <span className="text-wrapper-2">M</span>
            </div>
            <img className="img" alt="More options" src={more} />
          </div>

          <section className="group">
            <header className="title-header">
              <h3 className="title">Section title</h3>
              <IconButton color="default" size="medium">
                <div className="container">
                  <div className="state-layer">
                    <img className="img" alt="Expand" src={icon} />
                  </div>
                </div>
              </IconButton>
            </header>

            <div className="column">
              {[...Array(3)].map((_, index) => (
                <article key={index} className="list-item">
                  <div className="text-and-image">
                    <div className="image" />
                    <div className="content-2">
                      <div>
                        <h4 className="text-wrapper-3">Title</h4>
                        <p className="secondary-text">
                          Description duis aute irure dolor in reprehenderit in
                          voluptate velit.
                        </p>
                      </div>
                      <div className="leading-trailing">
                        <div className="leading">
                          <img className="img" alt="Icon" src={icon5} />
                          <span className="date">Today</span>
                          <span className="text-wrapper-4">•</span>
                          <span className="time">23 min</span>
                        </div>
                        <img className="img" alt="Thumbnail" src={image} />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};