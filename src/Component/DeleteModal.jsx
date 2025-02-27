import React, { useEffect, useState } from 'react';
import "../App.css";
import PropTypes from 'prop-types';
import DeleteConfirm from "./DeleteConfirm"
import DeleteCancel from './DeleteCancel';
import IncorrectUsernameFeedback from './IncorrectUsernameFeedback';
import { useNavigate } from 'react-router-dom';

// This component is an example of a modal dialog.  The content can be swapped out for different uses, and
// should be passed in from the parent class.
const Modal = ({ onClose, show, children, modalsOpened, onOpenNestedModal, submitForm, formData, handleChange}) => {
  
  const [isVisible, setIsVisible] = useState(false); //state for the feedback component, initially false (hidden)
  
  const navigate = useNavigate(); //for navigating auto/redirect

  const handleConfirm = () => {
    console.log("Username entered:", formData.username);
    if (modalsOpened===1) {
      setIsVisible(false); //set it here so when it renders it hides
      if (formData.username === "expectedUsername") { //change expected -> get their uname somehow
        submitForm(); //only submit if username matches
        console.log("Username matches, form submitted!")
        navigate("/delete_confirmation"); //then bring them to confirmation page
      } else {
        console.log("Username incorrect, please try again!");
        setIsVisible(true);
        return; //stop here don't go on
      }
    }
    onClose(); // Close the modal after selection of no
      //open another modal
    if (modalsOpened == 0 && onOpenNestedModal) { //controls nesting and recursion so no infinite. only first modal can open new
      setIsVisible(false); //reset feedback visibility before opening 2nd modal
      onOpenNestedModal() //open new modal here
    }
  };

  // Function to handle close event
  const handleClose = (e) => {
    onClose && onClose(e);
    setIsVisible(false); //reset visibility on close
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
          <DeleteConfirm onClick={handleConfirm}>Yes</DeleteConfirm>
          <DeleteCancel onClick={(e) => handleClose(e)}>No</DeleteCancel>
        </div>
        <IncorrectUsernameFeedback isVisible={isVisible}>Username incorrect, please try again!</IncorrectUsernameFeedback>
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