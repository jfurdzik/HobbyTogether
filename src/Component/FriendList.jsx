import React, { useEffect } from "react";
import blockIcon from "../assets/block_white_216x216.png";
import unblockIcon from "../assets/thumbsup.png";
import messageIcon from "../assets/comment.svg";
import unfriendIcon from "../assets/unfriend.png"; // 🔥 Add an unfriend icon
import { useNavigate } from "react-router-dom";
import { socket } from "../App";
import "./friend.css"; // Ensure correct CSS import

const FriendList = (props) => {
  const navigate = useNavigate();

  useEffect(() => {
    props.loadFriends();
  }, []);

  // ✅ Function to update friend status (Accept, Reject, Block, Unblock)
  const updateConnection = (id, status) => {
    console.log(`Updating User ID: ${id}, Status: ${status}`);
  
    const confirmMessage =
      status === "active"
        ? "Do you want to accept this friend request?"
        : status === "rejected"
        ? "Are you sure you want to reject this request?"
        : "Are you sure you want to block this user?";
  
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
      .then(() => {
        alert("Friend status updated!");
        props.loadFriends();
      })
      .catch(() => alert("Error updating friend request!"));
  };

  // ✅ Function to remove all instances of a friend
  const removeFriendCompletely = (friendId) => {
    if (!window.confirm("Are you sure you want to remove this friend completely?")) return;

    // Find all connections related to this friend
    const connectionsToRemove = props.connections.filter(
      (conn) => conn.toUser.id === friendId || conn.fromUser.id === friendId
    );

    if (connectionsToRemove.length === 0) {
      alert("No connections found for this user.");
      return;
    }

    console.log(`Removing ${connectionsToRemove.length} connections for Friend ID: ${friendId}`);

    // Send DELETE request for each connection
    const deleteRequests = connectionsToRemove.map((conn) =>
      fetch(process.env.REACT_APP_API_PATH + "/connections/" + conn.id, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
      })
    );

    // Wait for all delete requests to complete
    Promise.all(deleteRequests)
      .then(() => {
        alert("Friend removed successfully!");
        props.loadFriends(); // ✅ Refresh friend list after deleting
      })
      .catch(() => alert("Error removing friend!"));
  };

  // ✅ Function to handle different actions
  const conditionalAction = (status, connection) => {
    if (!connection?.toUser?.id) return null; // ✅ Prevent errors

    if (status === "pending" && connection.toUser.id === sessionStorage.getItem("user")) {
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

    // ✅ Show "Unfriend" button only for active friends
    if (status === "active") {
      return (
        <div>
          <img
            src={unfriendIcon}
            className="icon-btn unfriend-icon"
            alt="Unfriend"
            title="Unfriend"
            onClick={() => removeFriendCompletely(connection.toUser.id)}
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

    return (
      <img
        src={unblockIcon}
        className="icon-btn unblock-icon"
        alt="Unblock User"
        title="Unblock User"
        onClick={() => updateConnection(connection.id, "active")}
      />
    );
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
    if (connection?.toUser?.id && !acc.some((c) => c.toUser?.id === connection.toUser?.id)) {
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
            if (!connection || !connection.toUser || !connection.toUser.id) {
              console.warn("Skipping invalid connection:", connection);
              return null; // ✅ Skip invalid entries
            }
            return (
              <div key={connection.id} className="friend-card">
                <div className="friend-info">
                  {/* ✅ Ensure the correct sender is displayed */}
                  {connection.attributes.status === "pending"
                    ? connection.fromUser.attributes.username  // ✅ Show sender for pending requests
                    : connection.toUser.attributes.username} 
                  - <span className={`status ${connection.attributes.status}`}>
                      {connection.attributes.status}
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
                  {conditionalAction(connection.attributes.status, connection)}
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
