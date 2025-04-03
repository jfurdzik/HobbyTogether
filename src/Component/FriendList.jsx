import React, { useEffect, useState } from "react";
import blockIcon from "../assets/block_white_216x216.png";
import unblockIcon from "../assets/thumbsup.png";
import messageIcon from "../assets/comment.svg";
import unfriendIcon from "../assets/unfriend.png"; // Unfriend icon
import { useNavigate } from "react-router-dom";
import { socket } from "../App";
import "./friend.css"; // Ensure correct CSS import

const FriendList = (props) => {
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Current User ID (on FriendList load):", sessionStorage.getItem("user"));
    props.loadFriends();
  }, []);

  const [blockedUsers, setBlockedUsers] = useState(
    JSON.parse(localStorage.getItem("blockedUsers")) || []
  );

  // Log the blocked users list whenever it changes
  useEffect(() => {
    console.log("Blocked Users List (updated):", blockedUsers);
  }, [blockedUsers]); // <-- Runs every time blockedUsers updates

  const updateConnection = (id, status) => {
    console.log(`Updating User ID: ${id}, Status: ${status}`);

    let confirmMessage;
    switch (status) {
      case "active":
        confirmMessage = "Do you want to unblock this friend?";
        break;
      case "rejected":
        confirmMessage = "Are you sure you want to reject this request?";
        break;
      case "blocked":
        confirmMessage = "Are you sure you want to block this user?";
        break;
      default:
        confirmMessage = "Confirm action?";
    }

    if (!window.confirm(confirmMessage)) {
      return;
    }

    fetch(process.env.REACT_APP_API_PATH + "/connections/" + id, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
      body: JSON.stringify({
        attributes: { status: status, type: "friend" },
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("PATCH response:", data);
        console.log("Blocked User ID (from response):", data.toUser?.id);

        //get existing array of blocked users from local storage or make a new empty one - see use state
        let updatedBlockedUsers = [...blockedUsers];
        const toUserId = data.toUser?.id; //get the user we are blocking from data
        
        if (status === "blocked") { //when user gets blocked add to blocked list if not on already
          
          if (!updatedBlockedUsers.includes(toUserId)) {
            updatedBlockedUsers.push(toUserId);
          }
        } else if (status === "active") { //when user gets unblocked remove from blocked list (create new list without them on it)
          updatedBlockedUsers = updatedBlockedUsers.filter((userId) => userId !== toUserId);
        }
        localStorage.setItem("blockedUsers", JSON.stringify(updatedBlockedUsers));
        setBlockedUsers(updatedBlockedUsers); //updates state and triggers useEffect log changes

        alert("Friend status updated!");
        props.loadFriends();
      })
      .catch(() => alert("Error updating friend request!"));
  };

  const removeFriendCompletely = (friendId) => {
    if (!window.confirm("Are you sure you want to remove this friend completely?")) return;

    const connectionsToRemove = props.connections.filter(
      (conn) => conn.toUser?.id === friendId || conn.fromUser?.id === friendId
    );

    if (connectionsToRemove.length === 0) {
      alert("No connections found for this user.");
      return;
    }

    console.log(`Removing ${connectionsToRemove.length} connections for Friend ID: ${friendId}`);

    const deleteRequests = connectionsToRemove.map((conn) =>
      fetch(process.env.REACT_APP_API_PATH + "/connections/" + conn.id, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
      })
    );

    Promise.all(deleteRequests)
      .then(() => {
        alert("Friend removed successfully!");
        props.loadFriends();
      })
      .catch(() => alert("Error removing friend!"));
  };

  const conditionalAction = (status, connection) => {
    const currentUserID = Number(sessionStorage.getItem("user"));
    let blockedUsers = JSON.parse(localStorage.getItem("blockedUsers")) || [];

    if (status === "pending" && currentUserID !== connection.fromUser?.id) {
      return (
        <div>
          <button
            className="accept-btn"
            onClick={() => updateConnection(connection.id, "active")}
          >
            ✅ Accept
          </button>
          <button
            className="reject-btn"
            onClick={() => updateConnection(connection.id, "rejected")}
          >
            ❌ Reject
          </button>
        </div>
      );
    }

    if (status === "active") {
      return (
        <div>
          <img
            src={unfriendIcon}
            className="icon-btn unfriend-icon"
            alt="Unfriend"
            title="Unfriend"
            onClick={() => removeFriendCompletely(connection.toUser?.id)}
          />
          <img
            src={blockIcon}
            className="icon-btn block-icon"
            alt="Block User"
            title="Block User"
            onClick={() => updateConnection(connection.id, "blocked")}
          />
        </div>
      );
    }

    if (status === "blocked" || blockedUsers.includes(connection.toUser?.id)) {
      return (
        <img
          src={unblockIcon}
          className="icon-btn unblock-icon"
          alt="Unblock User"
          title="Unblock User"
          onClick={() => updateConnection(connection.id, "active")}
        />
      );
    }

    return null;
  };

  useEffect(() => {
    const handleCreateRoom = (data) => {
      console.log("Received data on /room-created event:", data);
      if (data && data.roomID) {
        console.log("Navigating to room:", data.roomID);
        navigate(`/messages/${data.roomID}`);
        sessionStorage.setItem("toUserID", props.userId);
      }
    };

    socket.on("/room-created", handleCreateRoom);

    return () => {
      socket.off("/room-created", handleCreateRoom);
    };
  }, [navigate, props.userId]);

  const uniqueConnections = props.connections.reduce((acc, connection) => {
    if (
      connection?.toUser?.id &&
      connection?.toUser?.attributes &&
      connection?.fromUser?.attributes &&
      !acc.some((c) => c.toUser?.id === connection.toUser?.id)
    ) {
      acc.push(connection);
    }
    return acc;
  }, []);

  const handleMessageClick = (connectionUser) => {
    console.log("Attempting to message user with ID:", connectionUser.id);

    socket.emit("/chat/join-room", {
      fromUserID: sessionStorage.getItem("user"),
      toUserID: connectionUser.id,
    });

    socket.once("/room-created", (data) => {
      if (data && data.roomID) {
        sessionStorage.setItem("toUserID", connectionUser.id);
        sessionStorage.setItem("roomID", data.roomID);
        navigate(`/messages/${data.roomID}`);
      } else {
        console.error("Room creation failed, no roomID received.");
      }
    });
  };

  if (props.error) {
    return <div className="error-message"> Error: {props.error.message} </div>;
  } else if (!props.isLoaded) {
    return <div className="loading-message"> Loading... </div>;
  } else {
    return (
      <div className="friend-list">
        <ul>
          {uniqueConnections.reverse().map((connection) => {
            if (
              !connection ||
              !connection.toUser?.id ||
              !connection.toUser?.attributes ||
              !connection.fromUser?.attributes
            ) {
              console.warn("Skipping invalid connection:", connection);
              return null;
            }

            const currentUserID = Number(sessionStorage.getItem("user"));

            let friendName = "Unknown";

            if (currentUserID === connection.fromUser?.id) {
              friendName = connection.toUser?.attributes?.username || "Unknown";
            } else {
              friendName = connection.fromUser?.attributes?.username || "Unknown";
            }

            const displayStatus =
              connection.attributes.status === "unblocked"
                ? "active"
                : connection.attributes.status;

            return (
              <div key={connection.id} className="friend-card">
                <div className="friend-info">
                  {friendName} -{" "}
                  <span className={`status ${displayStatus}`}>
                    {displayStatus}
                  </span>
                </div>
                <div className="friend-actions">
                  <img
                    src={messageIcon}
                    className="icon-btn message-icon"
                    alt="Message User"
                    title="Message User"
                    onClick={() => handleMessageClick(connection.toUser)}
                  />
                  {conditionalAction(displayStatus, connection)}
                </div>
              </div>
            );
          })}
        </ul>
      </div>
    );
  }
};

export default FriendList;
