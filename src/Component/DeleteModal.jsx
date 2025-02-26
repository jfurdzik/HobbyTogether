import React, { useEffect, useState } from 'react';
import "../App.css";
import PropTypes from 'prop-types';
import DeleteConfirm from "./DeleteConfirm"
import DeleteCancel from './DeleteCancel';

// This component is an example of a modal dialog.  The content can be swapped out for different uses, and
// should be passed in from the parent class.
const Modal = ({ onClose, show, children, modalsOpened, onOpenNestedModal, submitForm}) => {
  const [formData, setFormData] = useState({username: ""})

  const handleChange = (e) => {
         setFormData({...formData, [e.target.name]: e.target.value}) //update existing information using spread
       };

  const handleConfirm = () => {
    if (modalsOpened===1) {
      if (formData.username === "expectedUsername") { //change expected -> get their uname somehow
        submitForm(); //only submit if username matches
      } else {
        console.log("Username incorrect, please try again!");
        return; //stop here don't go on
      }
    }
    onClose(); // Close the modal after selection of no
      //open another modal
    if (modalsOpened == 0 && onOpenNestedModal) { //controls nesting and recursion so no infinite. only first modal can open new
      onOpenNestedModal() //open new modal here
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