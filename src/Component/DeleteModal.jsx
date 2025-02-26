import React, { useEffect, useState } from 'react';
import "../App.css";
import PropTypes from 'prop-types';
import DeleteConfirm from "./DeleteConfirm"
import DeleteCancel from './DeleteCancel';

// This component is an example of a modal dialog.  The content can be swapped out for different uses, and
// should be passed in from the parent class.
const Modal = ({ onClose, show, children, modalsOpened, onOpenNestedModal}) => {

  const handleConfirm = () => {
    console.log("Confirm clicked, closing modal");
    onClose(); // Close the modal after selection
      //open another modal
    if (modalsOpened<1 && onOpenNestedModal) { //controls nesting and recursion so no infinite. only first modal can open new
      console.log("open the new modal here")
      onOpenNestedModal()
    }
  };

  // Function to handle close event
  const handleClose = (e) => {
    onClose && onClose(e);
  };

  console.log("Modal Show is " + show);

  if (!show) {
    return null;
  }

  return (
    <div id="myModal" className="delete-modal">
      <div className="delete-modal-content">
        <div id="deletemodalcontent">{children}
        <div className="menu-options">
          <DeleteConfirm onClick={() => handleConfirm()}>Yes</DeleteConfirm>
          <DeleteCancel onClick={(e) => handleClose(e)}>No</DeleteCancel>
        </div>
        </div>
      </div>
    </div>
  );
};

// Prop types validation
Modal.propTypes = {
  onClose: PropTypes.func.isRequired,
  show: PropTypes.bool.isRequired
};

export default Modal;