import React, { useState, useEffect } from "react";
import {useNavigate} from "react-router-dom";
import { Link } from "react-router-dom";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa"; // Import arrow icons
import defaultProfile from "./images/defaultProfile.jpg";
import styles from "./navbar.module.css";
import friendsIcon from "./images/friendsIcon.png";
import helpIcon from "./images/helpIcon.png";
import logoutIcon from "./images/logOutIcon.png";
import communityIcon from "./images/communityIcon.png"
import aboutIcon from "./images/aboutIcon.png"
import styleIcon from "./images/styleIcon.png"
import updatesIcon from "./images/updatesIcon.png"

const Navbar = ({ logout }) => {
  const [isSidebarVisible, setSidebarVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const userID = sessionStorage.getItem("user");
  const [myInfo, setMyInfo] = useState([]);
  const [username, setUsername] = useState("");
  const [picture, setPicture] = useState("");
  const navigate = useNavigate();
  const [render, setRender] = useState(false);
  const [selectedButton, setSelectedButton] = useState("");

  const [sideBar, setSideBar] = useState(window.innerWidth <= 425);
  const loadMyStats = () => {
    // if the user is not logged in, we don't want to try loading posts, because it will just error out.
    if (sessionStorage.getItem("token")) {

      let url = process.env.REACT_APP_API_PATH + "/users/" + userID.toString();

      // make an api request to fetch all the posts which are original posts (not comments/don't have a parentId)
      fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
      })
          .then((res) => res.json())
          .then((result) => {
            setMyInfo(result);
            setUsername(() => result.attributes.username);
            setPicture(() => result.attributes.picture);
            console.log("From NAV: ", result);
            console.log("Result Attributes: ", result.attributes);

          })
          .catch((err) => {
            console.log("ERROR loading my profile.");
          });
    }
  };

  useEffect(() => {
    loadMyStats();
  }, [])

  // Update mobile state on resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) setSidebarVisible(true); // Ensure sidebar is visible on larger screens
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, );

  const handleNav = (location) => {
    navigate(location);
    if (location === "/community"){
      setSelectedButton(() => "Community");
    }
    else if (location === "/updates"){
      setSelectedButton(() => "Updates");
    }
    else if (location === "/friends"){
      setSelectedButton(() => "Friends");
    }
    else if (location === "/styleguide"){
      setSelectedButton(() => "Style");
    }
    else if (location === "/team"){
      setSelectedButton(() => "Team");
    }
    else if (location === "/help"){
      setSelectedButton(() => "Help");
    }
    else if (location === "/settings"){
      setSelectedButton(() => "Profile");
    }
  }

  const handleReset = () => {
    setSelectedButton(() => "");
  }

  const handleError = (e) => {
    console.log("Error: Profile Picture");
    e.target.onerror = null;
    e.target.src = defaultProfile;
  };

  useEffect(() => {
    const handleResize = () => {
      const currentWidth = window.innerWidth;
      setIsMobile(currentWidth < 1024);
      setSideBar(currentWidth <= 425);
      setSidebarVisible(currentWidth <= 425)
      if (currentWidth >= 1024) setSidebarVisible(true);
    };

    window.addEventListener("resize", handleResize);
    // Run once on mount to catch any late render mismatches
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);


  return (
    <div>
      {/* Toggle Button */}
      {isMobile && (
        <button className={styles.toggleButton} onClick={() => setSidebarVisible(!isSidebarVisible)}>
          {isSidebarVisible ? <FaChevronLeft /> : <FaChevronRight />}
        </button>
      )}
      
      {/* Sidebar */}

      {sideBar && (
      <div>
          <div id="sidenav" className= {`${styles.sideNav} ${isSidebarVisible ? styles.visible: styles.hidden}`}>

              <div className={styles.menuBox}>

                  <div className={selectedButton === "Updates"? styles.selectedButton : styles.menuButton} onClick={() => {handleNav("/updates")}}>
                    <Link to="/updates"><img src={updatesIcon} alt="Updates" title="Updates" /></Link>
                  </div>
                  <div className = { selectedButton === "Community"? styles.selectedButton : styles.menuButton} onClick={() => {handleNav("/community")}}>
                    <Link to="/community"><img src={communityIcon} alt="Community" title="Community" /></Link>
                  </div>

                  <div className={selectedButton === "Friends"? styles.selectedButton : styles.menuButton} onClick={() => {handleNav("/friends")}}>
                    <Link to="/friends"><img src={friendsIcon} alt="Friends" title="Friends" /></Link>
                  </div>
              
                  <div className={selectedButton === "Profile"? styles.selectedButton : styles.menuButton} onClick={() => {handleNav("/settings")}}>
                    <Link to="/settings"><img src={picture} className={styles.profilePic} alt="Settings" title="Settings" /></Link>
                  </div>

              </div>
          </div>
        </div>

      )}


      {!sideBar && (
          <div>
      <div id="sidenav" className= {`${styles.sideNav} ${isSidebarVisible ? styles.visible: styles.hidden}`}>
        <ul id="side-menu-items">

            <Link to="/settings" onClick={handleReset}><img src={picture || defaultProfile} onError={(e) => {
              e.target.onerror = null;
              e.target.src = defaultProfile;
            }} className={styles.profilePic} alt="Settings" title="Settings" /></Link>
          <p className={styles.profileText}>{username}</p>

          <div className={styles.menuBox}>
            <li>
              <div className={selectedButton === "Updates"? styles.selectedButton : styles.menuButton} onClick={() => {handleNav("/updates")}}>
                <Link to="/updates"><img src={updatesIcon} alt="Updates" title="Updates" /></Link> Updates
              </div>
            </li>
          <li>
            <div className={selectedButton === "Friends"? styles.selectedButton : styles.menuButton} onClick={() => {handleNav("/friends")}}>
            <Link to="/friends"><img src={friendsIcon} alt="Friends" title="Friends" /></Link> Friends
            </div>
          </li>
          <li>
            <div className={selectedButton === "Help"? styles.selectedButton : styles.menuButton} onClick={() => {handleNav("/help")}}>
              <Link to="/help"><img src={helpIcon} alt="Help" title="Help" /></Link> Help
            </div>
          </li>
          <li>
            <div className = {styles.menuButton} onClick={logout}>
              <img src={logoutIcon} alt="Logout" title="Logout" /> Logout
            </div>
          </li>
          <li>
            <div className = {selectedButton === "Community"? styles.selectedButton : styles.menuButton} onClick={() => {handleNav("/community")}}>
            <Link to="/community"><img src={communityIcon} alt="Community" title="Community" /></Link> Community
            </div>
          </li>
          <li>
            <div className = {selectedButton === "Team"? styles.selectedButton : styles.menuButton} onClick={() => {handleNav("/team")}}>
            <Link to="/team"><img src={aboutIcon} alt="Team" title="Team" /></Link> Team
            </div>
          </li>
          <li>
            <div className = {selectedButton === "Style"? styles.selectedButton : styles.menuButton} onClick={() => {handleNav("/styleguide")}}>
            <Link to="/styleguide"><img src={styleIcon} alt="Style" title="Style" /></Link> Style
            </div>
          </li>
          </div>
        </ul>
      </div>
    </div>
        )}
    </div>
  );
};

export default Navbar;