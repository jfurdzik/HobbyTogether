import React, { useEffect, useState } from 'react';
import "../App.css";
import PropTypes from 'prop-types';
import DeleteConfirm from "./DeleteConfirm"
import DeleteCancel from './DeleteCancel';

// This component is an example of a modal dialog.  The content can be swapped out for different uses, and
// should be passed in from the parent class.
const Modal = ({ onClose, show, children, onConfirm}) => {

  const [userResponse, setUserResponse] = useState(null); //user confirm/delete, init null

  const handleConfirm = (response) => {
    setUserResponse(response);
    console.log("Confirm clicked, closing modal");
    onClose(); // Close the modal after selection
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
          <DeleteConfirm onClick={() => handleConfirm(true)}>Yes</DeleteConfirm>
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