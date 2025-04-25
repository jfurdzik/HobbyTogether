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

        if (!res.ok) {
            throw new Error(`HTTP error! Status: ${res.status}`);
        }

        const result = await res.json();
        if (result) {
            const friendIDs = new Set(result.map((connection) => connection.toUserID));
            setExistingFriends(friendIDs);
        }
    } catch (error) {
        console.error("❌ Error fetching friends list:", error);
        // No alert, just logs the error in the console for debugging
    }
};


  const selectAutocomplete = (friendID) => {
    setFriendid(friendID);
    console.log("Set Friend ID to " + friendID);
  };
  const submitHandler = async (event) => {
    event.preventDefault();
  
    const currentUserID = sessionStorage.getItem("user");
  
    // 🛑 Prevent sending a friend request to yourself
    if (currentUserID === friendid) {
      alert("You can't add yourself as a friend! ❌");
      return;
    }
  
    console.log("Current User ID (Submitting Friend Request):", currentUserID);
    console.log("Selected Friend ID (Target):", friendid);
  
    // Fetch existing connections before sending a new request
    await fetchExistingFriends();
  
    console.log("Existing Friends Set:", existingFriends);
  
    if (existingFriends.has(friendid)) {
      alert("❌ Friend request already exists!");
      return;
    }
  
    const requestBody = {
      fromUserID: currentUserID,
      toUserID: friendid,
      attributes: { type: "friend", status: "pending" }
    };
  
    console.log("Friend Request Payload:", JSON.stringify(requestBody, null, 2));
  
    fetch(process.env.REACT_APP_API_PATH + "/connections", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
      body: JSON.stringify(requestBody),
    })
    .then((res) => res.json())
    .then((response) => {
      console.log("Friend Request API Response:", response);
      setResponseMessage("Friend request sent! ✅");
      loadFriends(); // 🔁 Live refresh
      setTimeout(() => setResponseMessage(""), 2000); // ✅ Optional: clears message after 2s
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
            currentUserId={userid}
            existingFriendIds={[...existingFriends]}
          />
        </div>
      </label>
      <input type="submit" value="Submit" className="submit-btn" />

      {responseMessage && <p className="success">{responseMessage}</p>}
    </form>
  );
};

export default FriendForm;
