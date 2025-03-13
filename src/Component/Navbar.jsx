import React from "react";
import { Link, useNavigate} from "react-router-dom";
import guidestyles from "./styleguide.module.css";


// pull in the images for the menu items
import postIcon from "../assets/post.svg";
import friendIcon from "../assets/friends.svg";
import settingsIcon from "../assets/settings.png";
import helpIcon from "../assets/help.svg";
import teamIcon from "../assets/team.svg";
import exitIcon from "../assets/exit.png";
import groupIcon from "../assets/group.png";
import styleIcon from "../assets/style.svg";


/* The Navbar class provides navigation through react router links.  Note the callback
   to the parent app class in the last entry... this is an example of calling a function
   passed in via props from a parent component */
const Navbar = ({ toggleModal, logout }) => {
  const navigate = useNavigate();

  const handleLogOutRedirect = () => {
    navigate("/");
  }

  return (
    <div id="sidenav" className="sidenav">
      <ul id="side-menu-items">
        <li className="pm admin student">
          <Link to="/">
            <img
                src={postIcon}
                className="sidenav-icon"
                alt="Posts"
                title="Posts"
            />
          </Link>
          Posts
        </li>
        <li className="pm admin">
          <Link to="/friends">
            <img
                src={friendIcon}
                className="sidenav-icon"
                alt="Friends"
                title="Friends"
            />
          </Link>
          Friends
        </li>
        <li className="pm admin">
          <Link to="/settings">
            <img
                src={settingsIcon}
                className="sidenav-icon"
                alt="Settings"
                title="Settings"
            />
          </Link>
          Profile
        </li>
        <li className="pm admin">
          <button
              className="link-button"
              onClick={toggleModal}
          >
            <img
                src={helpIcon}
                className="sidenav-icon"
                alt="Modal"
                title="Modal"
            />
          </button>
          Help
        </li>
        <li className="pm admin">
          <button className="link-button" onClick={{logout, handleLogOutRedirect}}>
            <img
                src={exitIcon}
                className="sidenav-icon"
                alt="Logout"
                title="Logout"
            />
          </button>
          Logout
        </li>
        <li className="pm admin">
          <Link to="/community">
            <img
                src={groupIcon}
                className="sidenav-icon"
                alt="Community"
                title="Community"
            />
          </Link>
          Community
        </li>
        <li className="pm admin">
          <Link to="/team">
            <img
                src={teamIcon}
                className="sidenav-icon"
                alt="Team"
                title="Team"
            />
          </Link>
          Team
        </li>
        <li className="pm admin">
          <Link to="/styleguide">
            <img
                src={styleIcon}
                className="sidenav-icon"
                alt="Style"
                title="Style"
            />
          </Link>
          Style
        </li>
      </ul>
    </div>
  );
};

export default Navbar;