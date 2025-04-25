import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./register.module.css";
import {height} from "@mui/system";
import guidestyles from "./styleguide.module.css";
import {Box, Fade} from "@mui/material";
import TutorialPrompt from "./TutorialPrompt"; // Make sure this path is correct
import TutorialPopup from "./TutorialPopup"; // Make sure this path is correct
import TutorialMenu from "./TutorialMenu"; // Make sure this path is correct
import HomeLeftContent from "./HomeLeftContent";
import loginstyles from "./login.module.css";


function countMatchingElements(stringList, targetString) {
  let count = 0;
  for (let element of stringList) {
    if (targetString.includes(element)) {
      count++;
    }
  }
  return count;
}

const RegisterForm = ({ setLoggedIn }) => {

    const stringIncludesAny = (text, stringList) => {
    for (const str of stringList) {
    if (text.includes(str)) {
      return true;
    }
  }
  return false;
};
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  // You can assign the user extra attributes for when they register an account.
  // As you can see on swagger, attributes is optional where its an object and you
  // can store extra attributes like profile picture, favorite color, etc.
  // to fill out when the user creates an account.

  const [attributes, setAttributes] = useState({
    additionalProp1: {},
  });

  const navigate = useNavigate();

  const [text, setText] = useState('');
  const [validUsername, setValidUsername] = useState("Default");
  const [validEmail, setValidEmail] = useState("Default");
  const [validPass, setValidPass] = useState("Default");

  const [validCaps, setValidCaps] = useState("Must have at least one capital letter.");
  const [validNum, setValidNum] = useState("Must have at least one number.");
  const [validSpecial, setValidSpecial] = useState("Must have one of the following characters: [!, @, #, $, %, ^, &, *, ?, ~].");
  const [validSize, setValidSize] = useState("Must have at least 8 characters.");

  const [enterSignUp, setEnterSignUp] = useState(false);
  const [enterLogin, setEnterLogin] = useState(false);
  const [enterAlrdy, setEnterAlrdy] = useState(false);
  const [sizeInd, setSizeInd] = React.useState(false);
  const [specInd, setSpecInd] = React.useState(false);
  const [capInd, setCapInd] = React.useState(false);
  const [numInd, setNumInd] = React.useState(false);
  const [validReg, setValidReg] = React.useState(false);
  const [enterPass, setEnterPass] = React.useState(false);
  
  // Tutorial states
  const [showTutorialPrompt, setShowTutorialPrompt] = useState(false);
  const [showTutorialMenu, setShowTutorialMenu] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [selectedTutorial, setSelectedTutorial] = useState(null);
  const [registerComplete, setRegisterComplete] = useState(false);

  const [takenUsernames, setTakenUsernames] = useState([]);

    useEffect(() => {
        let url = process.env.REACT_APP_API_PATH + "/users";
        console.log(url)

        // make an api request to fetch all the posts which are original posts (not comments/don't have a parentId)
        fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        })
            .then((res) => res.json())
            .then((result) => {
                if (result) {
                    let listUsers = result[0];
                    for (let element in listUsers){
                        if (listUsers[element]["attributes"] !== null){
                            let foundUsername = listUsers[element]["attributes"]["username"] ?? "";
                            if (foundUsername !== "")
                            {
                                setTakenUsernames((prev) => [...prev, foundUsername]);
                            }
                        }
                    }
                }
            })
            .catch((err) => {
                console.log("ERROR loading users");
            });
    }, []);


  const handleChangeUser = (event) => {
      setNoInput(false);
      if((event.target.value.length > 2) && (!takenUsernames.includes(event.target.value.toString()))){
      setValidUsername('Good');
      attributes.username = event.target.value;
      setUsername(event.target.value);
      }
      else{
          setValidUsername('Bad');
      }
  }
    const handleChangeEmail = (event) => {
    setNoInput(false);
    setText(event.target.value);
    setEmail(event.target.value);
    const isCharPresent = event.target.value.toString().includes("@");
    if(isCharPresent === true){
        setValidEmail(() =>'Good')
    }
    else{
        setValidEmail(() => 'Bad')
    }

  };

    let typingTimeout; // To clear timeout when needed
    const [isTyping, setIsTyping] = useState(false);

    const handleChangePass = (event) => {
    setNoInput(false);
    setText(event.target.value);
    setPassword(event.target.value);
    setEnterPass(true);
    setIsTyping(true);


    const nums = ["1","2","3","4","5","6","7","8","9","0"];
    const isNumberPresent = stringIncludesAny(event.target.value, nums);

    const specialChars = ["!","@","#","$","%","^","&","*","?","~"];
    const isCharsPresent = stringIncludesAny(event.target.value, specialChars);

    const capLetters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];
    const manyCaps = countMatchingElements(event.target.value, capLetters) > 0;

    const size = event.target.value.toString().length >= 8

    if((isNumberPresent === true) && (isCharsPresent === true) && (manyCaps === true) && (size === true)){
        setValidPass('Good')
        setValidReg(true)
        document.getElementById("signUpButton").disabled = false;
    }
    else{
        setValidPass('Bad')
        setValidReg(false)
        document.getElementById("signUpButton").disabled = true;
    }

    if(isNumberPresent === true){
        setNumInd(true)
    }
    else{
        setNumInd(false)
    }

    if(isCharsPresent === true){
        setSpecInd(true)
    }
    else{
        setSpecInd(false)
    }

    if(manyCaps === true){
        setCapInd(true)
    }
    else{
        setCapInd(false)
    }

    if(size === true){
        setSizeInd(true)
    }
    else{
        setSizeInd(false)
    }

    // Clear previous timeout and set a new one
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => setIsTyping(false), 10000); // Hide after 1s of inactivity

  };


  useEffect(() => {
    // Check if user just completed registration but hasn't responded to tutorial prompt
    const justRegistered = sessionStorage.getItem("justRegistered");
    if (justRegistered === "true" && sessionStorage.getItem("token")) {
      setRegisterComplete(true);
      setShowTutorialPrompt(true);
    } else if (sessionStorage.getItem("token") && !registerComplete) {
      navigate("/");
    }
  }, []);

  // Handle back button and navigation while tutorial prompt is showing
  useEffect(() => {
    if (showTutorialPrompt) {
      // Function to handle when user tries to go back
      const handlePopState = (event) => {
        // Prevent default back behavior
        event.preventDefault();
        
        // Show a confirmation dialog if they want to leave
        const confirmLeave = window.confirm("Are you sure you want to leave? You haven't completed the registration process.");
        
        if (confirmLeave) {
          // If they confirm, remove the registration marker and redirect
          sessionStorage.removeItem("justRegistered");
          navigate("/explore");
        } else {
          // If they don't confirm, push a new state to replace the one they went back to
          window.history.pushState(null, '', window.location.pathname);
        }
      };
      
      // Push a state to the history so there's something to go back to
      window.history.pushState(null, '', window.location.pathname);
      
      // Listen for back button (popstate event)
      window.addEventListener('popstate', handlePopState);
      
      // Clean up event listener
      return () => {
        window.removeEventListener('popstate', handlePopState);
      };
    }
  }, [showTutorialPrompt, navigate]);

  // Tutorial handlers
  const handleStartTutorial = () => {
    sessionStorage.removeItem("justRegistered");
    setShowTutorialPrompt(false);
    setShowTutorialMenu(true);
  };

  const handleSkipTutorial = () => {
    sessionStorage.removeItem("justRegistered");
    setShowTutorialPrompt(false);
    setShowTutorialMenu(false);
    setShowTutorial(false);
    navigate("/explore");
    window.location.reload();
    alert("Welcome to Alt+F4!");
  };

  const handleSelectTutorial = (tutorialId) => {
    setSelectedTutorial(tutorialId);
    setShowTutorialMenu(false);
    setShowTutorial(true);
  };

  const handleBackToMenu = () => {
    setShowTutorial(false);
    setSelectedTutorial(null);
    setShowTutorialMenu(true);
  };

  const handleCloseTutorial = () => {
    sessionStorage.removeItem("justRegistered");
    setShowTutorial(false);
    setShowTutorialMenu(false);
    setSelectedTutorial(null);
    navigate("/explore");
    window.location.reload();
  };

  const [noInput, setNoInput] = useState(false);

  const submitHandler = (event) => {
    // event.preventDefault() prevents the browser from performing its default action
    // In this instance, it will prevent the page from reloading
    // keeps the form from actually submitting as well
    event.preventDefault();

  console.log("email:", email);
  console.log("password:", password);
  console.log("username:", username);
    //don't allow submit if true and toggle noInput state so can show css
    if ((email === "") || (password === "") || (username === "")) {
      setNoInput(true);
      showPopup()
      console.log("no input has been set to true, will not submit form")
    } else {
      fetch(process.env.REACT_APP_API_PATH + "/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
            attributes,
        }),
      })
        .then((res) => res.json())
        .then((result) => {
          // Successfully registered an account
          console.log(result);
          // set the auth token and user ID in the session state
          sessionStorage.setItem("token", result.token);
          sessionStorage.setItem("user", result.userID);
          // Add this line to track registration state
        sessionStorage.setItem("justRegistered", "true");
        // call setLoggedIn hook from App.jsx to save the login state throughout the app
          setLoggedIn(true);
          setRegisterComplete(true);
          
          // Show tutorial prompt instead of directly navigating
          setShowTutorialPrompt(true);;
        });
    }
  };


  const pageStyle = {
    display: "flex",
    alignItems: "center",
    gap: "0px"
  };

  const registerBoxStyle = {
    display: "flex",
    flexDirection: "column",
    position: "relative",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    width:" 100%",
    maxWidth: "400px",
    margin: "auto"
  }

  //this is for the popup feedback for no input in form
  const [showUpdateMessage, setShowUpdateMessage] = useState(false);

    const showPopup = () => {
    setShowUpdateMessage(true);
    setTimeout(() => setShowUpdateMessage(false), 3000); // Hide after 3 seconds
  };
  return (
    <div className={styles.registrationPageFull} style={pageStyle}>
      <HomeLeftContent/>
      {/*Create a container to hold page content next to the side navigation bar. */}
      {/* <Box sx = {{display: "flex", flexDirection: "column", position:"relative", height: "100%", width: "50%", justifyContent: "center", alignItems: "center", marginLeft: "0"}}> */}
      <div className={loginstyles.loginWrapper} style={registerBoxStyle}>  
          {/* <div className={styles.formContainer}> */}
              <h1 className={styles.registerHeading}>Register</h1>
              {/* this is the no input in form feedback popup */}
              {showUpdateMessage && (
                <Fade in={showUpdateMessage} timeout={500}>
                      <Box sx={{
                          backgroundColor: "red",
                          display: "inline-block",
                          padding: "1vmin",
                          paddingTop: "0.5vmin",
                          paddingBottom: "0.5vmin",
                          borderRadius: "10px",
                          marginTop: "10vh",
                          position: "relative",
                          fontFamily: "Fira Code, serif",
                          transition: "ease-in-out",
                          boxShadow: "2px 2px 2px dimgrey"
                      }}>
                          <p style={{color: "white"}}>One or more forms are empty!!</p>
                      </Box>
                </Fade>)}
              <form onSubmit={submitHandler}>

                  {/*<label>
                      <input className={styles.textField}
                             type="username"
                          // event.target refers to the DOM that is triggered from an event, such as onChange, onClick, etc.
                          // event.target.value holds the value that is passed in to the input field from the onChange
                             placeholder={"Username"}
                             onChange={(event) => handleChangeUser(event)}
                          //Need to change, how should we implement username? Profile Edit after register or right on form?
                      />
                  </label>
                  <label id='validateEmail' className={styles.verifyButton}>{validUsername}</label>
                  <br/>*/}

                  <label className="input-label">Username</label> <br/>
                      <input
                          className={`${validUsername === "Good" ? styles.successTextField : validUsername === "Bad" ? styles.failTextField : styles.textField}`}
                          type="username"
                          // event.target refers to the DOM that is triggered from an event, such as onChange, onClick, etc.
                          // event.target.value holds the value that is passed in to the input field from the onChange
                          placeholder={"Username"}
                          onChange={(event) => handleChangeUser(event)}
                      />
                  
                  <br/>

                  <label className="input-label">Email Address</label> <br/>
                      <input
                          className={`${validEmail === "Good" ? styles.successTextField : validEmail === "Bad" ? styles.failTextField : styles.textField}`}
                          type="email"
                          // event.target refers to the DOM that is triggered from an event, such as onChange, onClick, etc.
                          // event.target.value holds the value that is passed in to the input field from the onChange
                          placeholder={"Email-Address"}
                          onChange={(event) => handleChangeEmail(event)}
                      />
                  
                  <br/>
                  <label className="input-label">Password</label> <br/>
                      <input
                          className={`${validPass === "Good" ? styles.successTextField : validPass === "Bad" ? styles.failTextField : styles.textField}`}
                          type="password"
                          placeholder={"Password"}
                          onChange={(event) => handleChangePass(event)}
                      />
                  
                  <br/>
                  {isTyping &&
                      <div className={styles.passBox}>
                          <label id='validSize'
                                 className={sizeInd ? styles.goodButton : styles.badButton}>{validSize}</label>
                          <br/>
                          <label id='validSpecial'
                                 className={specInd ? styles.goodButton : styles.badButton}>{validSpecial}</label>
                          <br/>
                          <label id='validNum'
                                 className={numInd ? styles.goodButton : styles.badButton}>{validNum}</label>
                          <br/>
                          <label id='validCaps'
                                 className={capInd ? styles.goodButton : styles.badButton}>{validCaps}</label>
                      </div>}
                  <br/>

                  <input id="signUpButton" type="submit" style={{fontSize: '3.5vmin'}}
                         className={`${validReg && !enterSignUp ? styles.signUpButton : validReg ? styles.signupButton : styles.signUpButtonBad}`}
                         value="Sign Up" disabled={true}
                  />
              </form>
              <br/>
              <div style={{alignSelf: 'flex-end', marginTop: "50px", margin: "auto"}}>
                      <Link to="/login">
                          <button
                              className={`${styles.signUpButton} ${enterLogin ? styles.signupButton : styles.signUpButton}`}
                              style={{ marginBottom: '0px' , marginTop: "2vh"}}
                              onMouseEnter={() => {
                                  if (!enterLogin) setEnterLogin(true);
                                  console.log(enterLogin)
                              }} onMouseLeave={() => {
                              if (enterLogin) setEnterLogin(false);
                          }}>Already have an account?
                          </button>
                      </Link>
              </div>
          </div>
          
          {/* Tutorial Prompt */}
          {showTutorialPrompt && (
            <TutorialPrompt 
              onStartTutorial={handleStartTutorial}
              onSkipTutorial={handleSkipTutorial}
            />
          )}

          {/* Tutorial Menu */}
          {showTutorialMenu && (
            <TutorialMenu 
              onSelectTutorial={handleSelectTutorial}
              onClose={handleSkipTutorial}
            />
          )}

          {/* Tutorial Popup */}
          {showTutorial && (
            <TutorialPopup 
              onClose={handleCloseTutorial} 
              tutorialType={selectedTutorial}
              onBackToMenu={handleBackToMenu}
            />
          )}
      </div>
    //   </div>
  );
};

export default RegisterForm;