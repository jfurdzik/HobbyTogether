import React, { useState, useEffect } from "react";
import Autocomplete from "./Autocomplete.jsx";
import "./friend.css"; // Ensure correct CSS import

const FriendForm = ({ userid, loadFriends }) => {
  const [friendname, setFriendname] = useState("");
  const [friendid, setFriendid] = useState("");
  const [responseMessage, setResponseMessage] = useState("");
  const [users, setUsers] = useState([]);
  const [existingFriends, setExistingFriends] = useState(new Set()); 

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

    fetchExistingFriends(); 
  }, []);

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
        setExistingFriends(friendIDs);
      }
    } catch (error) {
      alert("Error fetching friends list!");
    }
  };

  const selectAutocomplete = (friendID) => {
    setFriendid(friendID);
    console.log("Set Friend ID to " + friendID);
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    console.log("Submitting friend request for ID: " + friendid);

    const currentUserID = sessionStorage.getItem("user");

    if (!friendid) {
      alert("❌ Please select a user before submitting.");
      return;
    }

    if (friendid === currentUserID) {
      alert("❌ You cannot add yourself as a friend!");
      return;
    }

    await fetchExistingFriends();

    if (existingFriends.has(friendid)) {
      console.log("User is already a friend!");
      return;
    }

    console.log(`✅ Sending Friend Request - From: ${currentUserID} To: ${friendid}`);

    fetch(process.env.REACT_APP_API_PATH + "/connections", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
      body: JSON.stringify({
        fromUserID: currentUserID, // ✅ Sender
        toUserID: friendid, // ✅ Receiver
        attributes: { type: "friend", status: "pending" },
      }),
    })
      .then((res) => res.json())
      .then(() => {
        console.log("Friend request sent successfully!");
        setResponseMessage("Friend request sent! ✅");
        loadFriends();
        setTimeout(() => setResponseMessage(""), 3000);
      })
      .catch(() => alert("❌ Error sending friend request!"));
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

      {responseMessage && <p className="success">{responseMessage}</p>}
    </form>
  );
};

export default FriendForm;
