import React from "react";
import logo from "../assets/hobby-together-logo.png";

const HomeLeftContent = () => {
    return (
        <div>
            <img src={logo} alt="Logo" style={{width: "50vw"}}/>
            <p>Discover communities for every hobby imaginable. <br/>
            Connect with people who share your interests.</p>
        </div>
    );
};
export default HomeLeftContent;