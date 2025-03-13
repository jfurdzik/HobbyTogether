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
          let names = result[0]?.filter(user => user.attributes?.username) || [];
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
  
    const currentUserID = sessionStorage.getItem("user");
  
    // ✅ Prevent adding self as a friend
    if (friendid === currentUserID) {
      alert("❌ You cannot add yourself as a friend!");
      return;
    }
  
    // ✅ Ensure the friend is selected
    if (!friendid) {
      alert("Please select a user before submitting.");
      return;
    }
  
    // ✅ Fetch the latest friends list before checking
    try {
      const res = await fetch(process.env.REACT_APP_API_PATH + "/connections", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
      });

      const result = await res.json();
      const latestFriendIDs = new Set(result.map((connection) => connection.toUserID));

      // ✅ If the friend already exists, prevent duplicate addition
      if (latestFriendIDs.has(friendid)) {
        alert("❌ You are already friends with this user!");
        return;
      }

      // ✅ Proceed with adding the friend
      fetch(process.env.REACT_APP_API_PATH + "/connections", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
        body: JSON.stringify({
          toUserID: friendid, 
          fromUserID: currentUserID,  // ✅ Ensure sender ID is included
          attributes: { type: "friend", status: "pending" },
        }),
      })
        .then((res) => res.json())
        .then(() => {
          console.log("Friend request sent!");
          setResponseMessage("Friend request sent successfully! ✅");
          loadFriends();

          setTimeout(() => setResponseMessage(""), 3000);
        })
        .catch(() => alert("Error adding friend!"));
    } catch (error) {
      console.error("❌ Error checking existing friends:", error);
      alert("Error checking existing friends!");
    }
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

      {/* ✅ Only show "Friend request sent successfully!" */}
      {responseMessage && <p className="success">{responseMessage}</p>}
    </form>
  );
};

export default FriendForm;
