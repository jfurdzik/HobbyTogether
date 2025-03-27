import React, { useState, useEffect } from "react";
import "../App.css";
import styles from "./styleguide.module.css";
import guidestyles from "./styleguide.module.css";

const Profile = () => {
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [favoriteColor, setFavoriteColor] = useState("");
  const [picture, setPicture] = useState("");
  const [updateMessage, setUpdateMessage] = useState(""); // ✅ Confirmation Message
  const [bio, setBio] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Track the initial state for comparison
  const [initialData, setInitialData] = useState({});

  useEffect(() => {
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
            picture: result.attributes.picture || "",
            bio: result.attributes.bio || "",
          };

          setUsername(userData.username);
          setFirstName(userData.firstName);
          setLastName(userData.lastName);
          setFavoriteColor(userData.favoriteColor);
          setPicture(userData.picture);
          setBio(userData.bio);
          setInitialData(userData); // Save initial state
        }
      })
      .catch(() => {
        alert("Error fetching profile data!");
      });
  }, []);

  const submitHandler = (event) => {
    event.preventDefault();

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
      })
      .catch(() => {
        setUpdateMessage("Error updating profile ❌"); // ❌ Show error message
      });
  };

  // Check if any changes are made
  const isFormChanged =
    username !== initialData.username ||
    firstName !== initialData.firstName ||
    lastName !== initialData.lastName ||
    favoriteColor !== initialData.favoriteColor ||
    picture !== initialData.picture ||
    bio !== initialData.bio;

  return (
    <div className="profile-container">
       {/* ✅ Success/Error Message */}
       {updateMessage && <div className="update-message">{updateMessage}</div>}

      <div className="profile-picture">
        <img src={picture} alt="profile"/>
      </div>

      <form onSubmit={submitHandler} className="profile-form">
      <label for="profile-picture-upload" class="upload-label" >
  <div class="upload-icon">
    <img src="https://img.icons8.com/ios/50/000000/upload.png" alt="upload" />
  </div>
  <span class="upload-text">Upload Profile Picture From Desktop</span>
  <input type="file" id="profile-picture-upload" accept="image/*" onChange={(e) => setPicture(URL.createObjectURL(e.target.files[0]))} class="hidden-input" />
</label>
        <label>
          Username &nbsp; &nbsp; &nbsp;
          <input className={styles.textField} type="text" onChange={(e) => setUsername(e.target.value)} value={username} placeholder="Username" style={{width:"150px"}}/>
        </label>
        <label>
          First Name &nbsp; &nbsp; &nbsp;
          <input className={styles.textField} type="text" onChange={(e) => setFirstName(e.target.value)} value={firstName} placeholder="First Name" style={{width:"150px"}}/>
        </label>
        <label>
          Last Name &nbsp; &nbsp; &nbsp;
          <input className={styles.textField} type="text" onChange={(e) => setLastName(e.target.value)} value={lastName} placeholder="Last Name"style={{width:"150px"}}/>
        </label>
        <label>
          Favorite Color &nbsp; &nbsp; 
          <input className={styles.textField} type="text" onChange={(e) => setFavoriteColor(e.target.value)} value={favoriteColor} placeholder="Color" style={{placeholder: "white", width: "150px"}}/>
        </label>
        <label>Bio &nbsp;
          <br/>
        <textarea value={bio} onChange={(e) => setBio(e.target.value)} style={{width: "250px"}} placeholder="Enter a Bio!"/>
        </label>
        {/* ✅ Submit Button */}
        
        <div className="submit-container">
  <input
    type="submit" 
    value="Submit"
    disabled={!isFormChanged} 
    className={isFormChanged ? "btn-active" : "btn-disabled"}
    style= {{ textAlign: "center" }}
  />
</div>
      </form>

      {/* <div className="profile-info">
        <p style={{width: "400px", textAlign:"start"}}><strong>Username:</strong> {username}</p>
        <p style={{width: "400px", textAlign:"start"}}><strong>First Name:</strong> {firstName}</p>
        <p style={{width: "400px", textAlign:"start"}}><strong>Bio:</strong> <br/> {bio}</p>
      </div> */}
    </div>
  );
};

export default Profile;
