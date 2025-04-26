import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Settings from "./Component/Settings";
import HomePage from "./Component/HomePage";
import Navbar from "./Component/Navbar";
import Friends from "./Component/Friends";
import { Community } from "./Component/Community";
import { TopicPage } from "./Component/TopicPage";
import Modal from "./Component/Modal";
import PromiseComponent from "./Component/PromiseComponent";
import LoginForm from "./Component/LoginForm";
import RegisterForm from "./Component/RegisterForm";
import { PasswordReset } from "./Component/PasswordReset";
import Messaging from "./Component/Messaging";
import { io } from "socket.io-client";
import AboutMe from "./Component/AboutMe";
import { ProfilePageZiang } from "./pages/profiles/ziang/index";
import { ProfilePageEric } from "./pages/profiles/eric/index";
import { ProfilePageJen } from "./pages/profiles/Jen/index";
import { ProfilePageJohn } from "./pages/profiles/John/index";
import { ProfilePageMirna } from "./pages/profiles/Mirna/index";
import {ProfileTeams} from "./Component/Team"
import DeleteConfirmationPg from "./Component/DeleteConfirmationPg";
import {StyleGuide} from "./Component/StyleGuide";
import {Explore} from "./Component/Explore";
import { CreateCommunity } from "./Component/CreateCommunity";
import HelpPage from "./Component/HelpPage";
import {Updates} from "./Component/Updates";
// App.jsx is the starting point for the application.  This is the component called by index, which will be rendered when
// a user goes to your app URL.  This component will handle routing to other parts of your app, and any initial setup.

// Initalize the socket with the respective path and tenantID
// NEED this in App.jsx to use the socket throughout the application for real-time connections
const socket = io(process.env.REACT_APP_API_PATH_SOCKET, {
  path: '/hci/api/realtime-socket/socket.io',
  query: {
    tenantID: "altf4"
  }
})
export { socket }

function App() {
  
  // logged in state, which tracks the state if the user is currently logged in or not
  // initially set to false
  const [loggedIn, setLoggedIn] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [refreshPosts, setRefreshPosts] = useState(false);


  // basic logout function, removes token and user id from session storage
  const logout = (e) => {
    e.preventDefault();
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    setLoggedIn(false);
    
    const isLocalDevelopment = window.location.hostname === "localhost" 
    if (isLocalDevelopment) {
      window.location.href = "/";
    } else {
      window.location.href = "/hci/teams/altf4";
    }
  };

  //const login = (e) => {
  //  e.preventDefault();
  //  setRefreshPosts(true);
  //  setLoggedIn(true);
  //};

  const doRefreshPosts = () => {
    console.log("CALLING DOREFRESHPOSTS IN APP.JSX");
    setRefreshPosts(true);
  };

  const toggleModal = (e) => {
    e.preventDefault();
    // Take the current state of openModal, and update it to be the negated value of that
    // ex) if openModal == false, this will update openModal to true
    setOpenModal((prev) => !prev);
    console.log(openModal);
  };


  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (token) {
      setLoggedIn(true);
    }
  
    socket.on("connect", () => {
      console.log("Connected to HCI socket server");
    });
  }, []);

  // state variable for userToken, intiially set to an empty string
    const [userToken, setUserToken] = useState("");
  
  // useEffect hook, this will run everything inside the callback
  // function once when the component loads
  useEffect(() => {
    setUserToken(sessionStorage.getItem("token"));
  }, []);

  return (
    // the app is wrapped in a router component, that will render the
    // appropriate content based on the URL path.  Since this is a
    // single page app, it allows some degree of direct linking via the URL
    // rather than by parameters.  Note that the "empty" route "/", uses the HomePage
    // component, if you look in the HomePage component you will see a ternary operation:
    // if the user is logged in, show the "home page", otherwise show the login form.
    <Router basename={process.env.PUBLIC_URL}>
      <div className="App">
        <header className="App-header">
        {/* only render navbar if logged in */}
        {userToken && ( 
          <Navbar
          toggleModal={(e) => toggleModal(e)}
          logout={(e) => logout(e)}
          />
        )}
          
          <div className="maincontent" id="mainContent">
            <Routes>
              <Route path="/settings" element={<Settings toggleModal={(e) => toggleModal(e)}
                                                         logout={(e) => logout(e)} />} />
              <Route
                path="/"
                element={
                  <HomePage
                    setLoggedIn={setLoggedIn}
                    doRefreshPosts={doRefreshPosts}
                    appRefresh={refreshPosts}
                  />
                }
              />
              <Route
                path="/register"
                element={<RegisterForm setLoggedIn={setLoggedIn} />}
              />


              <Route
                path="/login"
                element={<LoginForm setLoggedIn={setLoggedIn} />}
              />
           

              <Route path="/reset_password" element={<PasswordReset />} /> 

              <Route path="/friends" element={<Friends />} />
              <Route path="/community" element={<Community />} />
              <Route path="/topic/:topicName" element={<TopicPage />} />
              <Route path="/promise" element={<PromiseComponent />} />
              {/* Declaring a route with a URL parameter "roomID" so that React router dynamically 
              captures the corresponding values in the URL when there is a match. 
              It is useful when dynamically rendering the same component for multiple paths.
              You can see how this is used in the Messaging component 
              as well as how this path is being set up in the FriendList component */}
              <Route path="/messages/:roomID" element={<Messaging />} />
              <Route path="/aboutme" element={<AboutMe />} />
              <Route path="/ziang_chen" element={<ProfilePageZiang />} />
              <Route path="/eric_conroy" element={<ProfilePageEric />} />
              <Route path="/jen_furdzik" element={<ProfilePageJen />} />
              <Route path="/john_nguyen" element={<ProfilePageJohn />} />
              <Route path="/mirna_ahmed" element={<ProfilePageMirna />} />
              <Route path="/team" element={<ProfileTeams />} />
              <Route path="/delete_confirmation" element={<DeleteConfirmationPg />} />
              <Route path="/styleguide" element = {<StyleGuide />}/>
              <Route path="/explore" element = {<Explore />}/>
              <Route path="/create-community" element = {<CreateCommunity />}/>
              <Route path="/help" element={<HelpPage />}/>
              <Route path="/updates" element = {<Updates />}/>
            </Routes>
          </div>
        </header>

        <Modal show={openModal} onClose={(e) => toggleModal(e)}>
          This is a modal dialog!
        </Modal>
      </div>
    </Router>
  );
}
export default App;

