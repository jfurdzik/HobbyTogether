import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./register.module.css";
import guidestyles from "./styleguide.module.css";
import { Box } from "@mui/material";
import TutorialPrompt from "./TutorialPrompt";
import TutorialPopup from "./TutorialPopup";

// Reusing your helper functions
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

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [attributes, setAttributes] = useState({
    additionalProp1: {},
  });
  const navigate = useNavigate();

  // Validation states
  const [text, setText] = useState('');
  const [validUsername, setValidUsername] = useState("Bad");
  const [validEmail, setValidEmail] = useState("Default");
  const [validPass, setValidPass] = useState("Default");

  const [validCaps, setValidCaps] = useState("Must have at least one capital letter.");
  const [validNum, setValidNum] = useState("Must have at least one number.");
  const [validSpecial, setValidSpecial] = useState("Must have one of the following characters: [!, @, #, $, %, ^, &, *, ?, ~].");
  const [validSize, setValidSize] = useState("Must have at least 8 characters.");

  // UI states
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
  const [showTutorial, setShowTutorial] = useState(false);

  let typingTimeout;
  const [isTyping, setIsTyping] = useState(false);

  // Form validation handlers
  const handleChangeUser = (event) => {
    if(event.target.value.length > 2){
      setValidUsername('Good');
    }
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
    typingTimeout = setTimeout(() => setIsTyping(false), 10000);
  };

  useEffect(() => {
    // If the user is logged in, make sure they cannot see the login form
    if (sessionStorage.getItem("token")) {
      navigate("/");
    }
  }, []);

  const submitHandler = (event) => {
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
        // call setLoggedIn hook from App.jsx to save the login state throughout the app
        setLoggedIn(true);
        
        // Instead of immediately redirecting, show the tutorial prompt
        setShowTutorialPrompt(true);
      });
  };

  // Tutorial handlers
  const handleStartTutorial = () => {
    setShowTutorialPrompt(false);
    setShowTutorial(true);
  };

  const handleSkipTutorial = () => {
    setShowTutorialPrompt(false);
    navigate("/explore");
    window.location.reload();
    alert("Welcome to Alt+F4!");
  };

  const handleCloseTutorial = () => {
    setShowTutorial(false);
    navigate("/explore");
    window.location.reload();
  };

  return (
    <Box sx = {{display: "flex", flexDirection: "column", position:"relative", height: "100%", width: "85%", justifyContent: "center", alignItems: "center"}}>
      <div className={styles.formContainer}>
        <h1 className={styles.registerHeading}>Register</h1>
        <form onSubmit={submitHandler}>
          <label>
            <input
              className={`${validEmail === "Good" ? styles.successTextField : validEmail === "Bad" ? styles.failTextField : styles.textField}`}
              type="email"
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
              }} 
              onMouseLeave={() => {
                if (enterLogin) setEnterLogin(false);
              }}
            >
              Already have an account?
            </button>
          </Link>
          <br/>
          <Link to="/reset-password">
            <button
              className={`${styles.signUpButton} ${enterAlrdy ? styles.signupButton : styles.signUpButton}`}
              style={{ marginBottom: '0px', marginTop: "2vh" }}
              onMouseEnter={() => {
                if (!enterAlrdy) setEnterAlrdy(true);
              }} 
              onMouseLeave={() => {
                if (enterAlrdy) setEnterAlrdy(false);
              }}
            >
              Forgot Password?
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

      {/* Tutorial Popup */}
      {showTutorial && (
        <TutorialPopup onClose={handleCloseTutorial} />
      )}
    </Box>
  );
};

export default RegisterForm;