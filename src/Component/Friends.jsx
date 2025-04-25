import React, { useState, useEffect } from "react";
import FriendForm from "./FriendForm";
import FriendList from "./FriendList";
import { useNavigate } from "react-router-dom";
import "./friends.css";

const Friends = () => {
  const [connections, setConnections] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // 🔑 Get user data from session storage
  const userToken = sessionStorage.getItem("token");
  const userID = sessionStorage.getItem("user");

  // ✅ Redirect to login if userToken is missing
  useEffect(() => {
    if (!userToken) {
      console.warn("❌ No user token found! Redirecting to login.");
      navigate("/");
      return;
    }

    loadFriends();
  }, [navigate]); // 🔥 Removed `userToken` to prevent infinite loop


  useEffect(() => {
    const interval = setInterval(() => {
      loadFriends(); // 🔁 refresh friend list every 5s
    }, 1000);
  
    return () => clearInterval(interval); // clean up
  }, []);
  
  // ✅ Fetch Friends List
  const loadFriends = () => {
    if (!userToken || !userID) {
      console.error("❌ No token or user ID found. Redirecting to login.");
      alert("Session expired! Please log in again.");
      navigate("/");
      return;
    }

    const apiUrl = `${process.env.REACT_APP_API_PATH}/connections?anyUserID=${userID}`;

    console.log("🔄 Fetching friends list from:", apiUrl);
    console.log("🔑 Using token:", userToken);

    fetch(apiUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + userToken,
      },
    })
      .then((res) => {
        console.log("📡 Response status:", res.status);
        if (res.status === 401) {
          console.error("❌ Unauthorized (401). Redirecting to login.");
          alert("Session expired! Please log in again.");
          navigate("/");
          return;
        }
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.json();
      })
      .then(
        (result) => {
          console.log("✅ Friends list fetched successfully:", result);
          setIsLoaded(true);
          setConnections(() => (result[0] || [])); // ✅ Ensure it's an array
        },
        (error) => {
          console.error("❌ Error fetching friends list:", error);
          setIsLoaded(true);
          setError(error);
          alert("Error fetching friends list! Check console for details.");
        }
      );
  };

  return (
      <div>
          <p className={"header"}>Friends</p>
    <div className={"page"}>
      <FriendForm userid={userID} loadFriends={loadFriends} />
      <FriendList
        userid={userID}
        loadFriends={loadFriends}
        connections={connections}
        setConnections={setConnections}
        isLoaded={isLoaded}
        error={error}
      />
    </div>
      </div>
  );
};

export default Friends;