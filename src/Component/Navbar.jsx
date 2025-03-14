import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import postIcon from "../assets/post.png";
import friendIcon from "../assets/friends.png";
import settingsIcon from "../assets/settings.png";
import helpIcon from "../assets/help.png";
import teamIcon from "../assets/team.svg";
import exitIcon from "../assets/exit.png";
import groupIcon from "../assets/group.png";
import styleIcon from "../assets/style.svg";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa"; // Import arrow icons

const Navbar = ({ toggleModal, logout }) => {
  const [isSidebarVisible, setSidebarVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 469);

  // Update mobile state on resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 469);
      if (window.innerWidth >= 468) setSidebarVisible(true); // Ensure sidebar is visible on larger screens
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div>
      {/* Toggle Button */}
      {isMobile && (
        <button className="toggle-btn" onClick={() => setSidebarVisible(!isSidebarVisible)}>
          {isSidebarVisible ? <FaChevronLeft /> : <FaChevronRight />}
        </button>
      )}

      {/* Sidebar */}
      <div id="sidenav" className={`sidenav ${isSidebarVisible ? "show" : "hide"}`}>
        <ul id="side-menu-items">
          <li>
            <Link to="/"><img src={postIcon} className="sidenav-icon" alt="Posts" title="Posts" /></Link> Posts
          </li>
          <li>
            <Link to="/friends"><img src={friendIcon} className="sidenav-icon" alt="Friends" title="Friends" /></Link> Friends
          </li>
          <li>
            <Link to="/settings"><img src={settingsIcon} className="sidenav-icon" alt="Settings" title="Settings" /></Link> Profile
          </li>
          <li>
            <button className="link-button" onClick={toggleModal}>
              <img src={helpIcon} className="sidenav-icon" alt="Help" title="Help" />
            </button> Help
          </li>
          <li>
            <button className="link-button" onClick={logout}>
              <img src={exitIcon} className="sidenav-icon" alt="Logout" title="Logout" />
            </button> Logout
          </li>
          <li>
            <Link to="/community"><img src={groupIcon} className="sidenav-icon" alt="Community" title="Community" /></Link> Community
          </li>
          <li>
            <Link to="/team"><img src={teamIcon} className="sidenav-icon" alt="Team" title="Team" /></Link> Team
          </li>
          <li>
            <Link to="/styleguide"><img src={styleIcon} className="sidenav-icon" alt="Style" title="Style" /></Link> Style
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
