import React, { useState, useEffect } from "react";
import Autocomplete from "./Autocomplete.jsx";
import guidestyles from "./styleguide.module.css";

const FriendForm = ({ userid, loadFriends }) => {
  const [friendname, setFriendname] = useState("");
  const [friendid, setFriendid] = useState("");
  const [responseMessage, setResponseMessage] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Fetch all users for the autocomplete suggestions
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
  }, []);

  // Set the friendid state when a user is selected from autocomplete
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
          setResponseMessage("Friend added successfully! ✅"); // ✅ Show success message
          loadFriends(); // ✅ Refresh the friends list

          // ✅ Clear the message after 3 seconds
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
      <input type="submit" value="Submit" />
      
      {/* ✅ Display Success Message */}
      {responseMessage && (
        <p style={{ color: "green", fontWeight: "bold" }}>{responseMessage}</p>
      )}
    </form>
  );
};

export default FriendForm;
