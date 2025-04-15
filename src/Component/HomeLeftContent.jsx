import React from "react";
import logo from "../assets/hobby-together-logo.png";

const HomeLeftContent = () => {
    const overallStyle = {
        display: "flex",
        flexDirection: "column",
        margin: "0px"
      };

    return (
        <div style={overallStyle}>
            <img src={logo} alt="Logo" style={{width: "55vw", verticalAlign: "bottom"}}/>
            <p>Discover communities for every hobby imaginable. <br/>
            Connect with people who share your interests.</p>
        </div>
    );
};
export default HomeLeftContent;