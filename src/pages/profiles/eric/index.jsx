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

          <div className="chrome-browser-bar">
            <img className="icons" alt="Browser icons" src={icons} />
            <div className="address-bar">
              <div className="URL">
                <img className="lock" alt="Lock" src={lock} />
                <span className="text">www.altf4.com/profile/eric_conroy</span>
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