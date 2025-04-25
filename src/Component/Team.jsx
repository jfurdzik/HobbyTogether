import IconButton from "@mui/material/IconButton";
import React from "react";
import IMG64311 from '../Component/images/mirna_profile.png';
import IMG2 from '../Component/images/john_profile.png';
import IMG3 from '../Component/images/jen_profile.png';
import IMG4 from '../Component/images/ziang_profile.png';
import IMG5 from '../Component/images/eric_profile.png';
import icon2 from "../pages/profiles/Mirna/assets/icon-2.svg";
import icon3 from "../pages/profiles/Mirna/assets/icon-3.svg";
import icon4 from "../pages/profiles/Mirna/assets/icon-4.svg";
import icon5 from "../pages/profiles/Mirna/assets/icon-5.svg";
import icon from "../pages/profiles/Mirna/assets/icon.svg";
import icons from "../pages/profiles/Mirna/assets/icons.svg";
import image from "../pages/profiles/Mirna/assets/image.png";
import image1 from "../pages/profiles/Mirna/assets/image1.svg";
import lock from "../pages/profiles/Mirna/assets/lock.svg";
import more from "../pages/profiles/Mirna/assets/more.svg";
import star from "../pages/profiles/Mirna/assets/star.svg";
import {Link} from "react-router-dom";
import teamIcon from "../assets/team.svg";
import "../Component/styleTeam.css";
import guidestyles from "./styleguide.module.css";


export const ProfileTeams = () => {
  return (
      <div className = {"content"}>
          <div className = {"header"}>Meet the Team</div>
          <div className={'profileWrap'}>
      <ul className={'profileGrid'}>
          <li className="pm admin">
              <Link to="/mirna_ahmed">
                  <img
                      src={IMG64311}
                      className="Image"
                      alt="Profile"
                      title="Team"
                  />
              </Link>
              Mirna
          </li>
          <li className="pm admin">
              <Link to="/john_nguyen">
                  <img
                      src={IMG2}
                      className="Image"
                      alt="Profile"
                      title="Team"
                  />
              </Link>
              John
          </li>
          <li className="pm admin">
              <Link to="/jen_furdzik">
                  <img
                      src={IMG3}
                      className="Image"
                      alt="Profile"
                      title="Team"
                  />
              </Link>
              Jen
          </li>


          <li className="pm admin">
              <Link to="/ziang_chen">
                  <img
                      src={IMG4}
                      className="Image"
                      alt="Profile"
                      title="Team"
                  />
              </Link>
              Ziang
          </li>
          <li className="pm admin">
              <Link to="/eric_conroy">
                  <img
                      src={IMG5}
                      className="Image"
                      alt="Profile"
                      title="Team"
                  />
              </Link>
              Eric
          </li>
      </ul>
          </div>
      </div>
  );
};