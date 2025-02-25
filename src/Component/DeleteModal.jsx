import React, { useEffect, useState } from 'react';
import "../App.css";
import PropTypes from 'prop-types';
import DeleteConfirm from "./DeleteConfirm"

// This component is an example of a modal dialog.  The content can be swapped out for different uses, and
// should be passed in from the parent class.
const Modal = ({ onClose, show, children }) => {

  const [userResponse, setUserResponse] = useState(null); //user confirm/delete, init null

  const handleConfirm = (response) => {
    setUserResponse(response);
    //onClick(response); // Pass the response back to the parent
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
        <span className="close" onClick={handleClose}>
          &times;
        </span>
        <div id="deletemodalcontent">{children}
        <DeleteConfirm>Yes</DeleteConfirm>
        <button>No</button>
        </div>
        {/* <button onClick={() => handleConfirm("No")}>No</button></div> */}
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