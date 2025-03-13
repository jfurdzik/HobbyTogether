import React, { useState, useEffect } from "react";
import Autocomplete from "./Autocomplete.jsx";
import "./friend.css"; // Ensure correct CSS import

const FriendForm = ({ userid, loadFriends }) => {
  const [friendname, setFriendname] = useState("");
  const [friendid, setFriendid] = useState("");
  const [responseMessage, setResponseMessage] = useState("");
  const [users, setUsers] = useState([]);
  const [existingFriends, setExistingFriends] = useState(new Set()); // ✅ Store friends in a Set

  // ✅ Fetch all users and friends on component mount
  useEffect(() => {
    fetch(process.env.REACT_APP_API_PATH + "/users/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((result) => {
        if (result) {
          let names = [];
          result[0].forEach((element) => {
            if (element.attributes?.username) {
              names.push(element);
            }
          });
          setUsers(names);
        }
      })
      .catch(() => alert("Error fetching users!"));

    fetchExistingFriends(); // ✅ Fetch existing friends
  }, []);

  // ✅ Fetch the user's current friends list
  const fetchExistingFriends = async () => {
    try {
      const res = await fetch(process.env.REACT_APP_API_PATH + "/connections", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
      });
      const result = await res.json();
      if (result) {
        const friendIDs = new Set(result.map((connection) => connection.toUserID));
        setExistingFriends(friendIDs); // ✅ Update state with latest friends
      }
    } catch (error) {
      alert("Error fetching friends list!");
    }
  };

  // ✅ Set the selected friend ID
  const selectAutocomplete = (friendID) => {
    setFriendid(friendID);
    console.log("Set Friend ID to " + friendID);
  };

  // ✅ Submit the form and prevent duplicate friend additions
  const submitHandler = async (event) => {
    event.preventDefault();
    console.log("Submitting friend request for ID: " + friendid);

    if (!friendid) {
      alert("Please select a user from the autocomplete list.");
      return;
    }

    // ✅ Refetch the latest friends list before checking duplicates
    await fetchExistingFriends();

    // ✅ If the friend already exists, do nothing (no error message)
    if (existingFriends.has(friendid)) {
      console.log("User is already a friend! No message shown.");
      return;
    }

    // ✅ Add the friend if not already added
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
      .then(() => {
        console.log("Friend added successfully!");
        setResponseMessage("Friend added successfully! ✅"); // ✅ Show success message
        loadFriends(); // ✅ Refresh the friends list

        // ✅ Add new friend to existingFriends list to prevent immediate duplicate add
        setExistingFriends((prev) => new Set(prev).add(friendid));

        setTimeout(() => setResponseMessage(""), 3000);
      })
      .catch(() => alert("Error adding friend!"));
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

      {/* ✅ Only show "Friend added successfully!" */}
      {responseMessage && <p className="success">{responseMessage}</p>}
    </form>
  );
};

export default FriendForm;
