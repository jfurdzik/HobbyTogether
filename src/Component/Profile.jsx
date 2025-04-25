import React, { useState, useEffect, useLayoutEffect } from "react";
import {useNavigate} from "react-router-dom";
import "../App.css";
import styles from "./profile.module.css";
import guidestyles from "./styleguide.module.css";
import SwipeScreenProfile from "./SwipeScreenProfile";
import { useSwipeable } from 'react-swipeable';
import helpIcon from "./images/helpIcon.png";
import logoutIcon from "./images/logOutIcon.png";
import {Link} from "react-router-dom";
import aboutIcon from "./images/aboutIcon.png";
import styleIcon from "./images/styleIcon.png";
import uploadIcon from "./images/uploadIcon.png";
import Modal from 'react-modal';
import DeleteButton from "./DeleteButton";

const Profile = ({toggleModal, logout}) => {
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [favoriteColor, setFavoriteColor] = useState("");
  const [picture, setPicture] = useState(uploadIcon);
  const [updateMessage, setUpdateMessage] = useState(""); // ✅ Confirmation Message
  const [bio, setBio] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState("success");
  const [isPictureChanged, setIsPictureChanged] = useState(false);

  // Track the initial state for comparison
  const [initialData, setInitialData] = useState({});

  useLayoutEffect(() => {
    fetch(
      `${process.env.REACT_APP_API_PATH}/users/${sessionStorage.getItem(
        "user"
      )}`,
      {
        method: "get",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
      }
    )
      .then((res) => res.json())
      .then((result) => {
        if (result && result.attributes) {
          const userData = {
            username: result.attributes.username || "",
            firstName: result.attributes.firstName || "",
            lastName: result.attributes.lastName || "",
            favoriteColor: result.attributes.favoritecolor || "",
            picture: result.attributes?.picture?.trim()? result.attributes.picture : uploadIcon,
            bio: result.attributes.bio || "",
          };

          setUsername(() => userData.username);
          setFirstName( () => userData.firstName);
          setLastName(() => userData.lastName);
          setFavoriteColor(() => userData.favoriteColor);
          setPicture(() => userData.picture);
          setBio(() => userData.bio);
          setInitialData( () => userData); // Save initial state
        }
      })
      .catch(() => {
        alert("Error fetching profile data!");
      });
  }, []);

  const submitHandler = (event) => {
    event.preventDefault();

    console.log("Fire")
    fetch(
      `${process.env.REACT_APP_API_PATH}/users/${sessionStorage.getItem(
        "user"
      )}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          attributes: { username, firstName, lastName, favoriteColor, picture, bio },
        }),
      }
    )
      .then((res) => res.json())
      .then((result) => {
        setIsSubmitted(true);
        setUpdateMessage("Profile updated successfully! ✅"); // ✅ Show success message
      setTimeout(() => {
        setIsSubmitted(false);
        setUpdateMessage(""); // Hide message after 3 seconds
      }, 3000);
        setInitialData({ username, firstName, lastName, favoriteColor, picture, bio }); // Update initial state after successful submission
          showSuccessModal("Profile Updated!")
      })
      .catch(() => {
          showErrorModal("Update Unsuccessful")
        setUpdateMessage("Error updating profile ❌"); // ❌ Show error message
      });
      if (isPictureChanged) {
          setTimeout(() => {
              window.location.reload();
          }, 2000);
      }
      setIsPictureChanged(false);
  };

  // Check if any changes are made
    const isFormChanged =
        Object.keys(initialData).length > 0 &&
        (
            username !== initialData.username ||
            firstName !== initialData.firstName ||
            lastName !== initialData.lastName ||
            favoriteColor !== initialData.favoriteColor ||
            picture !== initialData.picture ||
            bio !== initialData.bio
        );

    const [isMobile, setIsMobile] = useState(window.innerWidth < 425);

    useEffect(() => {
        const handleResize = () => {
            const currentWidth = window.innerWidth;
            setIsMobile(currentWidth < 425);
        };
        window.addEventListener("resize", handleResize);
        // Run once on mount to catch any late render mismatches
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const [dismissed, setDismissed] = useState(false);

    const pageHandlers = useSwipeable({
        onSwipedLeft: () => setDismissed(true),
        preventDefaultTouchmoveEvent: true,
        trackTouch: true,
    });

    const slideHandlers = useSwipeable({
        onSwipedRight: () => setDismissed(false),
        preventDefaultTouchmoveEvent: true,
        trackTouch: true,
    });

    const handleNav = (location) => {
        navigate(location);
    }

    const handleImageUpload = (e) => {
        const file = e.target.files[0]; // Get the uploaded file
        const maxSize = 1 * 1024 * 1024; // 1MB in bytes

        if (file) {
            if (file.size > maxSize) {
                // Handle file too large error
                alert("File size exceeds 1MB. Please upload a smaller image.");
            } else {
                // Create a FileReader to convert the image to a data URL
                const reader = new FileReader();
                reader.onloadend = () => {
                    // reader.result contains the base64 data URL
                    setPicture(reader.result);
                    setIsPictureChanged(true); // Set flag when picture changes
                };
                reader.readAsDataURL(file);
            }
        }
    };

    const showSuccessModal = (message) => {
        setModalMessage(message);
        setModalType("success");
        setIsModalOpen(true);

        setTimeout(() => {
            setIsModalOpen(false);
        }, 3000);
    };

    const showErrorModal = (message) => {
        setModalMessage(message);
        setModalType("error");
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    const customModalStyles = {
        content: {
            top: '50%',
            left: '50%',
            right: 'auto',
            bottom: 'auto',
            marginRight: '-50%',
            transform: 'translate(-50%, -50%)',
            padding: '20px',
            borderRadius: '10px',
            maxWidth: '400px',
            backgroundColor: modalType === 'success' ? '#4A4E69' : '#f44336',
            color: 'white',
            textAlign: 'center',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
            border: 'none',
            zIndex: '100000'
        },
        overlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1000
        }
    };

  return (
    <div {...pageHandlers}>
        <div className={styles.profilePage}>
            <div className={styles.header}>Profile</div>
            <div className={styles.page}>
            <div className={styles.profileContainer}>
        {isMobile && (
            <div>
                {dismissed && (
                    <div {...slideHandlers} className={styles.swipeScreen}>
                        <h2>Settings</h2>
                        <div className={styles.menuBox}>
                        <div className={styles.menuButton} onClick={toggleModal}>
                            <img src={helpIcon} alt="Help" title="Help" /> Help
                        </div>
                        <div className = {styles.menuButton} onClick={logout}>
                            <img src={logoutIcon} alt="Logout" title="Logout" /> Logout
                        </div>
                        <div className = {styles.menuButton} onClick={() => {handleNav("/team")}}>
                            <Link to="/team"><img src={aboutIcon} alt="Team" title="Team" /></Link> Team
                        </div>
                         <div className = {styles.menuButton} onClick={() => {handleNav("/styleguide")}}>
                             <Link to="/styleguide"><img src={styleIcon} alt="Style" title="Style" /></Link> Style
                    </div>
                    </div>
                    </div>
                        )}
            </div>
        )}
       {/* ✅ Success/Error Message */}
       {updateMessage && <div className={styles.updateMessage}>{updateMessage}</div>}

                <div className = {styles.info}>
                <form onSubmit={submitHandler} className={styles.profileForm}>
                    <div className={styles.profileEdit}>
                <div className = {styles.pictureContainer}>
      <div className={styles.profilePicture}>
        <img src={picture} alt="profile"/>
      </div>

      <label for="profile-picture-upload" className={styles.uploadLabel} >
  <span className={styles.uploadText}>
      <div className={styles.uploadIcon}>
    <img src="https://img.icons8.com/ios/50/000000/upload.png" alt="upload" />
  </div>
      Upload Profile Picture From Desktop
       </span>
  <input type="file"
      id="profile-picture-upload"
         accept="image/*"
         onChange={handleImageUpload}
         className="hidden-input" />
</label>
          </div>
          <div className = {styles.inputForm}>
        <label>
          Username &nbsp; &nbsp;
          <input className={styles.textField} type="text" onChange={(e) => setUsername(e.target.value)} value={username} placeholder="Username"/>
        </label>
        <label>
          First Name &nbsp; &nbsp;
          <input className={styles.textField} type="text" onChange={(e) => setFirstName(e.target.value)} value={firstName} placeholder="First Name" />
        </label>
        <label>
          Last Name &nbsp; &nbsp;
          <input className={styles.textField} type="text" onChange={(e) => setLastName(e.target.value)} value={lastName} placeholder="Last Name"/>
        </label>
        <label>
          Favorite Color &nbsp; &nbsp;
          <input className={styles.textField} type="text" onChange={(e) => setFavoriteColor(e.target.value)} value={favoriteColor} placeholder="Color"/>
        </label>
              <div className = {styles.bioField}>
        <label>Bio &nbsp; &nbsp;</label>
        <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Enter a Bio!" className={styles.textBox}/>
          </div>
          </div>
                    </div>
        {/* ✅ Submit Button */}
                    <div className={ styles.submitContainer}>
                        <input
                            type="submit"
                            value="Submit"
                            disabled={!isFormChanged}
                            className={isFormChanged ? styles.menuButton : styles.inactiveButton}
                            style= {{ textAlign: "center" }}
                        />
                    </div>
                    <br/>
                    <DeleteButton/>

            </form>

      {/* <div className="profile-info">
        <p style={{width: "400px", textAlign:"start"}}><strong>Username:</strong> {username}</p>
        <p style={{width: "400px", textAlign:"start"}}><strong>First Name:</strong> {firstName}</p>
        <p style={{width: "400px", textAlign:"start"}}><strong>Bio:</strong> <br/> {bio}</p>
      </div> */}
    </div>
            </div>
        </div>

        <Modal
            isOpen={isModalOpen}
            onRequestClose={closeModal}
            style={customModalStyles}
            contentLabel="Profile Update Status"
        >
            <h2>{modalType === 'success' ? '✅ Success' : '❌ Error'}</h2>
            <p>{modalMessage}</p>
            <button
                onClick={closeModal}
                style={{
                    backgroundColor: 'white',
                    color: modalType === 'success' ? '#4CAF50' : '#f44336',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '5px',
                    marginTop: '15px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}
            >
                Close
            </button>
        </Modal>

    </div>
    </div>
  );
};

export default Profile;
