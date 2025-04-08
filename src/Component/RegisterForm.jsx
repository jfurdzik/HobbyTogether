import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./register.module.css";
import {height} from "@mui/system";
import guidestyles from "./styleguide.module.css";
import {Box} from "@mui/material";
import TutorialPrompt from "./TutorialPrompt"; // Make sure this path is correct
import TutorialPopup from "./TutorialPopup"; // Make sure this path is correct
import TutorialMenu from "./TutorialMenu"; // Make sure this path is correct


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
  // You can assign the user extra attributes for when they register an account.
  // As you can see on swagger, attributes is optional where its an object and you
  // can store extra attributes like profile picture, favorite color, etc.
  // to fill out when the user creates an account.
  const [attributes, setAttributes] = useState({
    additionalProp1: {},
  });
  const navigate = useNavigate();

  const [text, setText] = useState('');
  const [validUsername, setValidUsername] = useState("Bad");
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

  const handleChangeUser = (event) => {
      if(event.target.value.length > 2){
      setValidUsername('Good');}
  }
    const handleChangeEmail = (event) => {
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

  const submitHandler = (event) => {
    // event.preventDefault() prevents the browser from performing its default action
    // In this instance, it will prevent the page from reloading
    // keeps the form from actually submitting as well
    event.preventDefault();
    fetch(process.env.REACT_APP_API_PATH + "/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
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
        setShowTutorialPrompt(true);
      });
  };



  return (
      //Create a container to hold page content next to the side navigation bar.
      <Box sx = {{display: "flex", flexDirection: "column", position:"relative", height: "100%", width: "85%", justifyContent: "center", alignItems: "center"}}>
          <div className={styles.formContainer}>
              <h1 className={styles.registerHeading}>Register</h1>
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
                  <label>
                      <input
                          className={`${validEmail === "Good" ? styles.successTextField : validEmail === "Bad" ? styles.failTextField : styles.textField}`}
                          type="email"
                          // event.target refers to the DOM that is triggered from an event, such as onChange, onClick, etc.
                          // event.target.value holds the value that is passed in to the input field from the onChange
                          placeholder={"Email-Address"}
                          onChange={(event) => handleChangeEmail(event)}
                      />
                  </label>
                  <br/>
                  <label>
                      <input
                          className={`${validPass === "Good" ? styles.successTextField : validPass === "Bad" ? styles.failTextField : styles.textField}`}
                          type="password"
                          placeholder={"Password"}
                          onChange={(event) => handleChangePass(event)}
                      />
                  </label>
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
              <div style={{alignSelf: 'flex-end', marginTop: "100px"}}>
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
                      <br/>
                      <Link to="/reset-password">
                          <button
                              className={`${styles.signUpButton} ${enterAlrdy ? styles.signupButton : styles.signUpButton}`}
                              style={{ marginBottom: '0px', marginTop: "2vh" }}
                              onMouseEnter={() => {
                                  if (!enterAlrdy) setEnterAlrdy(true);
                              }} onMouseLeave={() => {
                              if (enterAlrdy) setEnterAlrdy(false);
                          }}>Forgot Password?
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
      </Box>
  );
};

export default RegisterForm;