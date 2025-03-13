import React, { useState, useEffect } from "react";
import Autocomplete from "./Autocomplete.jsx";
import "./friend.css"; // Ensure correct CSS import

const FriendForm = ({ userid, loadFriends }) => {
  const [friendname, setFriendname] = useState("");
  const [friendid, setFriendid] = useState("");
  const [responseMessage, setResponseMessage] = useState("");
  const [users, setUsers] = useState([]);
  const [existingFriends, setExistingFriends] = useState([]);

  useEffect(() => {
    // Fetch all users for autocomplete suggestions
    fetch(process.env.REACT_APP_API_PATH + "/users/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then(
        (result) => {
          if (result) {
            let names = [];
            result[0].forEach((element) => {
              if (element.attributes && element.attributes.username) {
                names.push(element);
              }
            });
            setUsers(names);
          }
        },
        () => {
          alert("Error fetching users!");
        }
      );

    // Fetch current friends to prevent duplicate adding
    fetch(process.env.REACT_APP_API_PATH + "/connections", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then(
        (result) => {
          if (result) {
            let friends = result.map((connection) => connection.toUserID);
            setExistingFriends(friends);
          }
        },
        () => {
          alert("Error fetching friends list!");
        }
      );
  }, []);

  // Set the friend ID when a user is selected from autocomplete
  const selectAutocomplete = (friendID) => {
    setFriendid(friendID);
    console.log("Set Friend ID to " + friendID);
  };

  const submitHandler = (event) => {
    event.preventDefault();
    console.log("Submitting friend request for ID: " + friendid);

    if (!friendid) {
      alert("Please select a user from the autocomplete list.");
      return;
    }

    // Check if user is already a friend
    if (existingFriends.includes(friendid)) {
      console.log("User is already a friend!");
      setResponseMessage("You are already friends with this user!");

      // Clear message after 3 seconds
      setTimeout(() => setResponseMessage(""), 3000);
      return;
    }

    // Make the API call to add the friend
    fetch(process.env.REACT_APP_API_PATH + "/connections", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
      body: JSON.stringify({
        toUserID: friendid,
        fromUserID: sessionStorage.getItem("user"),
        attributes: { type: "friend", status: "active" },
      }),
    })
      .then((res) => res.json())
      .then(
        (result) => {
          console.log("Friend added successfully!");
          setResponseMessage("Friend added successfully! ✅");
          loadFriends(); // Refresh the friends list

          // Update the existing friends list
          setExistingFriends([...existingFriends, friendid]);

          // Clear the message after 3 seconds
          setTimeout(() => setResponseMessage(""), 3000);
        },
        () => {
          alert("Error adding friend!");
        }
      );
  };

  return (
    <form onSubmit={submitHandler} className="profileform">
      <label>
        Find a Friend!
        <br />
        <div className="autocomplete">
          <Autocomplete
            suggestions={users}
            selectAutocomplete={(e) => selectAutocomplete(e)}
          />
        </div>
      </label>
      <input type="submit" value="Submit" className="submit-btn" />

      {/* Success or Error Message */}
      {responseMessage && (
        <p className={responseMessage.includes("successfully") ? "success" : "error"}>
          {responseMessage}
        </p>
      )}
    </form>
  );
};

export default FriendForm;
