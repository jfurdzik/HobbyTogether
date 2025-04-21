import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Profile from "./Profile"
import DeleteButton from "./DeleteButton";
import Modal from "./Modal";
import guidestyles from "./styleguide.module.css";



const Settings = ({toggleModal, logout}) => {
  const navigate = useNavigate();
  //DELETE BUTTON MODAL set to false initially (hide)
  
  // variable for userToken to check authorization
  const userToken = sessionStorage.getItem("token");

  // useEffect hook, this will run everything inside the callback
  // function once when the component loads
  // the dependency array has userToken inside of it, which means the useEffect will
  // run everything inside of it everytime the userToken variable changes
  useEffect(() => {
    console.log(userToken);
    if (!userToken) {
      navigate("/");
    }
  }, [userToken]);

  

  return (
    <div className="settings">
      <p>Profile</p>
      <Profile userid={sessionStorage.getItem("user")} toggleModal={(e) => toggleModal(e)}
          logout={(e) => logout(e)}  />
      <DeleteButton/>
    </div>    
  );
};

export default Settings;
