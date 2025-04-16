import React from "react";
import logo from "../assets/hobby-together-logo.png";
import style from "./homeleft.module.css"

const HomeLeftContent = () => {
    const overallStyle = {
        display: "flex",
        flexDirection: "column",
        margin: "0px"
      };

    return (
        <div style={overallStyle}>
            <img src={logo} alt="Logo" className={style.logo}/>
            <p>Discover communities for every hobby imaginable. <br/>
            Connect with people who share your interests.</p>
        </div>
    );
};
export default HomeLeftContent;