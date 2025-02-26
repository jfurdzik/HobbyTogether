import React, { useEffect, useState } from "react";
import DeleteModal from "./DeleteModal";

function DeleteButton() {
    //modal code - cp from app.jsx and modal.jsx
    const [openModal, setOpenModal] = useState(false);
    const toggleModal = (e) => {
    e.preventDefault();
    // Take the current state of openModal, and update it to be the negated value of that
    // ex) if openModal == false, this will update openModal to true
    setOpenModal((prev) => !prev);
    console.log(openModal);
  };

  //hover state for changing button color when mouse over
  const [isHovering, setIsHovering] = useState(false);
  const handleClickDelete = (e) => toggleModal(e); //make sure its a function

  return (
    <>
        <button id="delete-button" onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)} style={{ backgroundColor: isHovering ? "brown" : "crimson" }} onClick={handleClickDelete}>
        DELETE PROFILE
        </button>
        <DeleteModal show={openModal} onClose={() => setOpenModal(false)}>
            Are you sure you want to delete your account? <br/>
            This action cannot be undone!! <br/> <br/>
        </DeleteModal>
    </>
  );
}
export default DeleteButton;