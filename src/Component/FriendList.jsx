import React, { useEffect, useState } from "react";
import blockIcon from "../assets/block_white_216x216.png";
import unblockIcon from "../assets/thumbsup.png";
import messageIcon from "../assets/comment.svg";
import unfriendIcon from "../assets/unfriend.png";
import { useNavigate } from "react-router-dom";
import { socket } from "../App";
import "./friend.css";

const FriendList = (props) => {
  const navigate = useNavigate();
  const currentUserID = Number(sessionStorage.getItem("user"));
  const [activeTab, setActiveTab] = useState("requests");

  useEffect(() => {
    props.loadFriends();
  }, []);

  const updateConnection = async (connection, status) => {
    let confirmMessage;
    switch (status) {
      case "active":
        confirmMessage = "Do you want to unblock or accept this friend?";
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

    if (!window.confirm(confirmMessage)) return;

    const isFromUser = connection.fromUser?.id === currentUserID;

    if (status === "blocked" && !isFromUser) {
      try {
        await fetch(process.env.REACT_APP_API_PATH + "/connections/" + connection.id, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + sessionStorage.getItem("token"),
          },
        });

        await fetch(process.env.REACT_APP_API_PATH + "/connections", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + sessionStorage.getItem("token"),
          },
          body: JSON.stringify({
            fromUserID: currentUserID,
            toUserID:
              connection.fromUser?.id === currentUserID
                ? connection.toUser?.id
                : connection.fromUser?.id,
            attributes: { status: "blocked", type: "friend" },
          }),
        });

        alert("User successfully blocked.");
        props.loadFriends();
        return;
      } catch (err) {
        alert("Failed to block user.");
        return;
      }
    }

    fetch(process.env.REACT_APP_API_PATH + "/connections/" + connection.id, {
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

  const removeFriendRequest = (connectionId) => {
    if (!window.confirm("Are you sure you want to cancel this friend request?")) return;

    fetch(process.env.REACT_APP_API_PATH + "/connections/" + connectionId, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
    })
      .then(() => {
        alert("Friend request cancelled.");
        props.loadFriends();
      })
      .catch(() => alert("Error cancelling friend request!"));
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
    const isBlocker = connection.fromUser?.id === currentUserID && connection.attributes?.status === "blocked";

    if (status === "pending") {
      const isReceiver = currentUserID === connection.toUser?.id;
      const isSender = currentUserID === connection.fromUser?.id;

      if (isReceiver) {
        return (
          <div>
            <button className="accept-btn" onClick={() => updateConnection(connection, "active")}>
              ✅ Accept
            </button>
            <button className="reject-btn" onClick={() => removeFriendRequest(connection.id)}>
              ❌ Reject
            </button>
          </div>
        );
      }
      if (isSender) {
        return (
          <button className="reject-btn" onClick={() => removeFriendRequest(connection.id)}>
            ❌ Cancel Request
          </button>
        );
      }
    }

    if (status === "active") {
      return (
        <div>
          <img
            src={unfriendIcon}
            className="icon-btn unfriend-icon"
            alt="Unfriend"
            title="Unfriend"
            onClick={() =>
              removeFriendCompletely(
                currentUserID === connection.fromUser?.id ? connection.toUser?.id : connection.fromUser?.id
              )
            }
          />
          <img
            src={blockIcon}
            className="icon-btn block-icon"
            alt="Block User"
            title="Block User"
            onClick={() => updateConnection(connection, "blocked")}
          />
        </div>
      );
    }

    if (status === "blocked") {
      if (isBlocker) {
        return (
          <img
            src={unblockIcon}
            className="icon-btn unblock-icon"
            alt="Unblock User"
            title="Unblock User"
            onClick={() => updateConnection(connection, "active")}
          />
        );
      }
    }

    if (status === "rejected") {
      return (
        <button className="accept-btn" onClick={() => updateConnection(connection, "active")}>
          🔄 Re-add Friend
        </button>
      );
    }

    return null;
  };

  const uniqueConnections = props.connections.reduce((acc, connection) => {
    const otherUserID = currentUserID === connection.fromUser?.id ? connection.toUser?.id : connection.fromUser?.id;
    const existingIndex = acc.findIndex(
      (c) => c.toUser?.id === otherUserID || c.fromUser?.id === otherUserID
    );

    const isPending = connection.attributes?.status === "pending";
    const isReceiver = connection.toUser?.id === currentUserID;
    const isBlocker = connection.fromUser?.id === currentUserID && connection.attributes?.status === "blocked";

    if (existingIndex === -1) {
      acc.push(connection);
    } else {
      const existing = acc[existingIndex];
      const existingIsBlocker = existing.fromUser?.id === currentUserID && existing.attributes?.status === "blocked";
      const preferNew = (isBlocker && !existingIsBlocker) || (isReceiver && isPending);

      if (preferNew) {
        acc.splice(existingIndex, 1);
        acc.push(connection);
      }
    }
    return acc;
  }, []);

  const filteredConnections = {
    requests: uniqueConnections.filter((c) => c.attributes?.status === "pending"),
    friends: uniqueConnections.filter((c) => c.attributes?.status === "active"),
    blocked: uniqueConnections.filter((c) => c.attributes?.status === "blocked"),
  };

  const handleMessageClick = (connection) => {
    const otherUser = currentUserID === connection.fromUser?.id ? connection.toUser : connection.fromUser;

    socket.emit("/chat/join-room", {
      fromUserID: currentUserID,
      toUserID: otherUser.id,
    });

    socket.once("/room-created", (data) => {
      if (data?.roomID) {
        sessionStorage.setItem("toUserID", otherUser.id);
        sessionStorage.setItem("roomID", data.roomID);
        navigate(`/messages/${data.roomID}`);
      } else {
        console.error("Room creation failed.");
      }
    });
  };

  if (props.error) {
    return <div className="error-message">Error: {props.error.message}</div>;
  } else if (!props.isLoaded) {
    return <div className="loading-message">Loading...</div>;
  } else {
    return (
      <div className="friend-list">
        <div className="tab-header">
          <button
            className={activeTab === "requests" ? "active-tab" : ""}
            onClick={() => setActiveTab("requests")}
          >
            Requests
          </button>
          <button
            className={activeTab === "friends" ? "active-tab" : ""}
            onClick={() => setActiveTab("friends")}
          >
            Friends List
          </button>
          <button
            className={activeTab === "blocked" ? "active-tab" : ""}
            onClick={() => setActiveTab("blocked")}
          >
            Blocked
          </button>
        </div>
        <ul>
          {filteredConnections[activeTab].reverse().map((connection) => {
            if (
              !connection ||
              !connection.toUser?.id ||
              !connection.toUser?.attributes ||
              !connection.fromUser?.attributes
            ) {
              return null;
            }

            const isSender = currentUserID === connection.fromUser?.id;
            const friendName = isSender
              ? connection.toUser?.attributes?.username || "Unknown"
              : connection.fromUser?.attributes?.username || "Unknown";

            const displayStatus =
              connection.attributes.status === "unblocked"
                ? "active"
                : connection.attributes.status;

            return (
              <div key={connection.id} className="friend-card">
                <div className="friend-info">
                  {friendName} - <span className={`status ${displayStatus}`}>{displayStatus}</span>
                </div>
                <div className="friend-actions">
                  <img
                    src={messageIcon}
                    className="icon-btn message-icon"
                    alt="Message User"
                    title="Message User"
                    onClick={() => handleMessageClick(connection)}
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
