import React, { useEffect, useState } from "react";
import LoginForm from "./LoginForm";
import Posts from "./Posts";
import guidestyles from "./styleguide.module.css";
import HomeLeftContent from "./HomeLeftContent";

const HomePage = ({ isLoggedIn, setLoggedIn, doRefreshPosts, appRefresh }) => {
  // state variable for userToken, intiially set to an empty string
  const [userToken, setUserToken] = useState("");

  // useEffect hook, this will run everything inside the callback
  // function once when the component loads
  useEffect(() => {
    setUserToken(sessionStorage.getItem("token"));
  }, []);

  // if the user is not logged in, show the login form.  Otherwise, show the post form
  const homeContentStyle = {
    display: "flex",
    justifyContent: "center",
  };
  return (
    <div>
      {!userToken ? (
        <div className="HomeContent" style={homeContentStyle}>
          <HomeLeftContent/>
          <LoginForm setLoggedIn={setLoggedIn} />
        </div>
      ) : (
        <Posts doRefreshPosts={doRefreshPosts} appRefresh={appRefresh} />
      )}
    </div>
  );
};

export default HomePage;
