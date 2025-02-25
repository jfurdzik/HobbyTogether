import React, { useEffect, useState } from "react";
import Modal from "./Modal";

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

  //hover state for changing color when mouse over
  const [isHovering, setIsHovering] = useState(false);
  //const handleClickDelete = () => window.confirm("Are you sure you want to delete?\nThis action cannot be undone!!");
  const handleClickDelete = (e) => toggleModal(e);

  return (
    <>
        <button id="delete-button" onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)} style={{ backgroundColor: isHovering ? "brown" : "crimson" }} onClick={handleClickDelete}>
        DELETE PROFILE
        </button>
        <Modal show={openModal} onClose={(e) => toggleModal(e)}>
            Are you sure you want to delete your account? This action cannot be undone!!
        </Modal>
    </>
  );
}
export default DeleteButton;