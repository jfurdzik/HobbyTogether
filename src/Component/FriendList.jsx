import React, { useEffect } from "react";
import blockIcon from "../assets/block_white_216x216.png";
import unblockIcon from "../assets/thumbsup.png";
import messageIcon from "../assets/comment.svg";
import { useNavigate } from "react-router-dom";
import { socket } from "../App";
import "./friend.css"; // Ensure correct CSS import

const FriendList = (props) => {
  const navigate = useNavigate();

  useEffect(() => {
    props.loadFriends();
  }, []);

  const updateConnection = (id, status) => {
    console.log(`updateConnection called for User ID: ${id}, Status: ${status}`);

    const confirmMessage =
      status === "active"
        ? "Are you sure you want to add this user as a friend?"
        : "Are you sure you want to block this user?";

    if (!window.confirm(confirmMessage)) {
      console.log("User cancelled the confirmation.");
      return;
    }

    console.log(`User confirmed. Proceeding to update connection ${id} to status ${status}`);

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
      .then(
        () => {
          alert("User updated successfully!"); // Confirmation popup
          props.setConnections([]);
          props.loadFriends();
        },
        () => {
          alert("Error updating user!");
        }
      );
  };

  const conditionalAction = (status, id) => {
    return status === "active" ? (
      <img
        src={blockIcon}
        className="icon-btn block-icon"
        alt="Block User"
        title="Block User"
        onClick={() => updateConnection(id, "blocked")}
      />
    ) : (
      <img
        src={unblockIcon}
        className="icon-btn unblock-icon"
        alt="Unblock User"
        title="Unblock User"
        onClick={() => updateConnection(id, "active")}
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
    if (!acc.some((c) => c.toUser.id === connection.toUser.id)) {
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
          {uniqueConnections.reverse().map((connection) => (
            <div key={connection.id} className="friend-card">
              <div className="friend-info">
                {connection.toUser.attributes.username} -{" "}
                <span className={`status ${connection.attributes.status}`}>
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
                {conditionalAction(connection.attributes.status, connection.id)}
              </div>
            </div>
          ))}
        </ul>
      </div>
    );
  }
};

export default FriendList;
