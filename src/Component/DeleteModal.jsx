import React, { useEffect, useState } from 'react';
import "../App.css";
import "../delete.css";
import PropTypes from 'prop-types';
import DeleteConfirm from "./DeleteConfirm"
import DeleteCancel from './DeleteCancel';
import IncorrectUsernameFeedback from './IncorrectUsernameFeedback';
import { useNavigate } from 'react-router-dom';


// This component is an example of a modal dialog.  The content can be swapped out for different uses, and
// should be passed in from the parent class.
const Modal = ({ onClose, show, children, modalsOpened, onOpenNestedModal, submitForm, formData, handleChange}) => {
  
  const [isVisible, setIsVisible] = useState(false); //state for the feedback component, initially false (hidden)
  const [loggedIn, setLoggedIn] = useState(true); //for logging out

  const logout = (e) => {
    if (e) e.preventDefault(); //only if e exists remove e
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    setLoggedIn(false);
    // reloads the window, so we get back to the login form
    window.location.reload();
  };

  const handleConfirm = async () => {
    console.log("Username entered:", formData.username);
    if (modalsOpened===1) {
      setIsVisible(false); //set it here so when it renders it hides

      const userID = sessionStorage.getItem("user"); //get the user id from session storage -> see LoginForm.jsx
      const token = sessionStorage.getItem("token");
      
      if (!userID) { //user id error handling
        console.error("No user ID found in session storage");
      }
      
      try {
        const response = await fetch(process.env.REACT_APP_API_PATH + "/users/" + userID, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.text(); //1st get response as text
      })
      .then(text => {
        return text ? JSON.parse(text) : {}; // Parse JSON only if text exists
      })
      .then(async data => {
        console.log("User Data:", data);
        if (data.attributes?.username) {
          //get the username from the fetched data
          const username = data.attributes.username;
          console.log("Extracted username: ", username);
        

          if (formData.username === username) { //matches! - proceed to delete
            submitForm(); //only submit if username matches
            console.log("Username matches, form submitted!")
            console.log("Extracted token: ", token);

            //fetch a DELETE request to delete their profile
            await fetch(process.env.REACT_APP_API_PATH + "/users/" + userID + "?relatedObjectsAction=delete", {
              method: "DELETE",
              headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`, // Add Authorization header with token
              },
            })
            console.log("called delete");
            logout(); //log them out after deletion
            
            onClose(); //close modal once deletion successful
          } else {
            console.log("Username incorrect, please try again!");
            setIsVisible(true); //show the feedback but DONT CLOSE MODAL
          }
        } else {
          console.error("Username not found in response");
        }
      })
      } catch(error) {
        console.error("Error fetching user data"+error);
      }
      
      
    }
    //onClose(); // Close the modal after selection of no
      //open another modal
    if (modalsOpened === 0 && onOpenNestedModal) { //controls nesting and recursion so no infinite. only first modal can open new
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