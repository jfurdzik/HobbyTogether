import React, { useEffect, useState } from "react";
import DeleteModal from "./DeleteModal";
import styles from "./styleguide.module.css";
import guidestyles from "./styleguide.module.css";
import "../delete.css";

function DeleteButton() {
    //modal code - cp from app.jsx and modal.jsx
    const [openModal, setOpenModal] = useState(false); //first modal
    const [openNestedModal, setOpenNestedModal] = useState(false); //second modal
    const [formData, setFormData] = useState({ username: "" }); //formData state for username

    const toggleModal = (e) => { //first modal toggle function
    e.preventDefault();
    // Take the current state of openModal, and update it to be the negated value of that
    // ex) if openModal == false, this will update openModal to true
    setOpenModal((prev) => !prev);
    console.log(openModal);
  };

  const toggleNestedModal = (e) => { //second modal toggle function
    e.preventDefault();
    setOpenNestedModal((prev) => !prev);
    console.log(openNestedModal);
  };

  //hover state for changing button color when mouse over
  const [isHovering, setIsHovering] = useState(false);
  const handleClickDelete = (e) => toggleModal(e); //make sure its a function

  // Handle change for input field
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log("final confirmation: form submission triggered");
    //api call for deletion here
  }

  return (
    <>
        <button className={styles.badButton} style={{fontSize:"2vmin", whiteSpace: "nowrap", textAlign: "center"}} id="delete-button" onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)} onClick={handleClickDelete}>DELETE PROFILE</button>
        <DeleteModal 
        show={openModal} 
        onClose={() => setOpenModal(false)} 
        modalsOpened={0} 
        onOpenNestedModal={() => setOpenNestedModal(true)}
        submitForm={handleSubmit}
        formData={formData}
        handleChange={handleChange}>
            Are you sure you want to delete your account? <br/>
            This action cannot be undone!! <br/> <br/>
        </DeleteModal>

        <DeleteModal 
        show={openNestedModal} 
        onClose={() => setOpenNestedModal(false)} 
        modalsOpened={1}
        submitForm={handleSubmit}
        formData={formData}
        handleChange={handleChange}>
          Please enter your username to confirm account deletion. Deletion cannot be undone.  <br/>
            <input type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter Username"></input>
        </DeleteModal>
    </>
  );
}
export default DeleteButton;