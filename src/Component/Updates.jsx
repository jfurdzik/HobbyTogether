import React, { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom";
import PostForm from "./PostForm";
import PostingList from "./PostingList";
import "./posts.css"
import guidestyles from "./styleguide.module.css";
import styles from "./updates.module.css";


export const Updates = ({ doRefreshPosts, appRefresh }) => {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showPopup, setShowPopup] = useState(true);
  const userToken = sessionStorage.getItem("token");
  const userID = sessionStorage.getItem("user");
  const navigate = useNavigate();
  const [connections, setConnections] = useState([]);
  const [friendID, setFriendID] = useState([]);
  const myFriends = [...new Set(friendID)];
  const friendPosts = [...new Set(posts)];
  const [allCommunityPosts, setAllCommunityPosts] = useState([]);
  const communityPosts = [...new Set(allCommunityPosts)];
  const [myInfo, setMyInfo] = useState(null);

  const [friends, setFriends] = useState(true);
  const [blocked, setBlocked] = useState([]);
  const [communities, setCommunities] = useState(false);
  let path = window.location.pathname;

  // load all the posts in the database to display on the screen in the home page

    const loadMyStats = () => {
        // if the user is not logged in, we don't want to try loading posts, because it will just error out.
        if (sessionStorage.getItem("token")) {

            setTimeout(() => {
                setShowPopup(false); // Hide after 3 seconds
            }, 1000);

            let url = process.env.REACT_APP_API_PATH + "/users/" + userID.toString();
            // make an api request to fetch all the posts which are original posts (not comments/don't have a parentId)
            fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + sessionStorage.getItem("token"),
                },
            })
                .then((res) => res.json())
                .then((result) => {
                    setMyInfo(result);
                    console.log (myInfo);
                    let lowerHobbies = [];
                    for (let i = 0; i < result.attributes?.selectedHobbies?.length; i++){
                        let hobby = result.attributes.selectedHobbies[i];
                        lowerHobbies.push(hobby.toLowerCase());
                    }
                    setMyInfo((prev) => ({
                        ...prev,
                        attributes: {
                            ...prev.attributes,
                            selectedHobbies: lowerHobbies,
                        }
                    }))

                })
                .catch((err) => {
                    setIsLoaded(true);
                    setError(err);
                    console.log("ERROR loading my profile.");
                    console.log(err);
                });
        }
    };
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
                    let connect = result[0];
                    for (let i = 0; i < connect.length; i++){
                        let element = connect[i];
                        if((element.attributes.status === "active") && (element.attributes.type === "friend")){
                            if(!(element.fromUserID.toString() === userID)){
                                //console.log(element.fromUserID.toString())
                                //console.log(element)
                                if(!(friendID.includes(element.fromUserID.toString()))) {
                                    console.log(friendID)
                                    setFriendID((prev) => [...prev, element.fromUserID.toString()]);
                                }
                                console.log("Added")
                            }
                            else{
                                //console.log(element.toUserID.toString())
                                //console.log(element)
                                if(!(friendID.includes(element.toUserID.toString()))) {
                                    console.log(friendID)
                                    setFriendID((prev) => [...prev, element.toUserID.toString()]);
                                }
                                console.log("Added")
                        }
                        }
                        else if((element.attributes.status === "blocked")){
                            if(!(element.fromUserID.toString() === userID)){
                                if(!(blocked.includes(element.fromUserID.toString()))) {
                                    setBlocked((prev) => [...prev, element.fromUserID.toString()]);
                                }
                                console.log("Added")
                            }
                            else{
                                if(!(blocked.includes(element.toUserID.toString()))) {
                                    console.log(blocked)
                                    setBlocked((prev) => [...prev, element.toUserID.toString()]);
                                }
                                console.log("Added")
                            }
                        }
                    }
                },
                (error) => {
                    console.error("❌ Error fetching friends list:", error);
                    setIsLoaded(true);
                    setError(error);
                    alert("Error fetching friends list! Check console for details.");
                }
            );
    };
  const loadPosts = () => {
        // if the user is not logged in, we don't want to try loading posts, because it will just error out.
        if (sessionStorage.getItem("token")) {

            setTimeout(() => {
                setShowPopup(false); // Hide after 3 seconds
            }, 1000);

            let url = process.env.REACT_APP_API_PATH + "/posts?parentID=";

            // make an api request to fetch all the posts which are original posts (not comments/don't have a parentId)
            fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + sessionStorage.getItem("token"),
                },
            })
                .then((res) => res.json())
                .then((result) => {
                    if (result) {
                        let hobbies = myInfo.attributes.selectedHobbies
                        setIsLoaded(true);
                        let allPosts = result[0];
                        console.log("My Friends: ", myFriends);
                        console.log("My Hobbies: ", hobbies);
                        for (let i = 0; i < allPosts.length; i++){
                            let element = allPosts[i];
                            if (myFriends.includes(element.authorID.toString())){
                                setPosts((prev) => [...prev, element]);
                            }
                            if (hobbies.includes(element.attributes?.topic ?? "Not specified")){
                                setAllCommunityPosts((prev) => [...prev, element]);
                            }
                        }
                    }
                })
                .catch((err) => {
                    setIsLoaded(true);
                    setError(err);
                    console.log("ERROR loading posts");
                });
        }
    };



  useEffect(() => {
    // the first thing we do when the component is ready is load the posts.
      loadMyStats();
        loadFriends();
  }, []);

  useEffect(() =>{
      if (myInfo != null){
        loadPosts();
      }
  }, [connections, myInfo]);


  const allFriendPosts = friendPosts.filter(
        (obj, index, self) =>
            index === self.findIndex((o) => o.id === obj.id)
  );

  const uniqueCommunityPosts = allCommunityPosts.filter(
        (obj, index, self) =>
            (!blocked.includes(obj.authorID.toString())) &&
            index === self.findIndex((o) => o.id === obj.id)
  );

  useEffect(() =>{
      console.log("All posts", allFriendPosts);
      console.log("Hobby Posts", uniqueCommunityPosts)
      console.log("BLOCKED: ",blocked)
  }, [allFriendPosts])

    const [friendsActive, setFriendsActive] = useState(true);
    const [communitiesActive, setCommunitiesActive] = useState(false);

  return (
    <div>

      {/* {showPopup && (
        <div className={'popup'}>
          Welcome to Alt-F4!
        </div>
      )} */}

        <div className={styles.header}>Updates</div>

        <div className={styles.page}>
        <div className={styles.buttonContainer}>
        <button className={`${styles.defaultButton} ${friendsActive ? styles.selectedButton : styles.defaultButton}`} onClick={() => {setCommunities(false); setFriends(true); setFriendsActive(true); setCommunitiesActive(false)}}>Friends</button>
        <button className={`${styles.defaultButton} ${communitiesActive ? styles.selectedButton : styles.defaultButton}`} onClick={() => {setCommunities(true); setFriends(false); setCommunitiesActive(true); setFriendsActive(false)}}>Communities</button>
    </div>

        <div>
        {friends && (
            <div className={styles.postBox}>
      <PostingList
        refresh={appRefresh}
        posts={allFriendPosts}
        error={error}
        isLoaded={isLoaded}
        type="postlist"
        loadPosts={loadPosts}
      />
                {/*<div className={styles.discussionBox}>hello</div>*/}
            </div>
        )}

        {communities && (
            <div className={styles.postBox}>
            <PostingList
                refresh={appRefresh}
                posts={uniqueCommunityPosts}
                error={error}
                isLoaded={isLoaded}
                type="postlist"
                loadPosts={loadPosts}
                path={path}
            />
                {/*<div className={styles.discussionBox}>hello</div>*/}
            </div>
        )}

        </div>
        </div>
    </div>
  );
};
