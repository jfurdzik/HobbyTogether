import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./register.css"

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

  const isCharPresent = false;
  const [text, setText] = useState('');
  const [validEmail, setValidEmail] = useState("Bad");
  const [validPass, setValidPass] = useState("Bad");

  const [validCaps, setValidCaps] = useState("Must have at least one capital letter.");
  const [validNum, setValidNum] = useState("Must have at least one number.");
  const [validSpecial, setValidSpecial] = useState("Must have one of the following characters: [!, @, #, $, %, ^, &, *, ?, ~].");
  const [validSize, setValidSize] = useState("Must have at least 8 characters.");

  const [sizeInd, setSizeInd] = React.useState(false);
  const [specInd, setSpecInd] = React.useState(false);
  const [capInd, setCapInd] = React.useState(false);
  const [numInd, setNumInd] = React.useState(false);
  const [validReg, setValidReg] = React.useState(false);
  const [enterPass, setEnterPass] = React.useState(false);

    const handleChangeEmail = (event) => {
    setText(event.target.value);
    setEmail(event.target.value);
    const isCharPresent = event.target.value.toString().includes("@");
    if(isCharPresent === true){
        setValidEmail('Good')
    }
    else{
        setValidEmail('Bad')
    }

  };

        const handleChangePass = (event) => {
    setText(event.target.value);
    setPassword(event.target.value);
    setEnterPass(true)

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


  };


  useEffect(() => {
    // If the user is logged in, make sure they cannot see the login form
    if (sessionStorage.getItem("token")) {
      navigate("/");
    }
  }, []);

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
        // call setLoggedIn hook from App.jsx to save the login state throughout the app
        setLoggedIn(true);
        // Reload the window for when the user logs in to show the posts
        navigate("/");
        window.location.reload();
      });
  };

  return (
      <>
          <h1 className={'registerHeading'}>Register</h1>
          <form onSubmit={submitHandler}>

              <label>
                  <input className={"textField"}
                         type="username"
                      // event.target refers to the DOM that is triggered from an event, such as onChange, onClick, etc.
                      // event.target.value holds the value that is passed in to the input field from the onChange
                         placeholder={"Username"}
                         onChange={(event) => handleChangeEmail(event)}
                         //Need to change, how should we implement username? Profile Edit after register or right on form?
                  />
              </label>
              <label id='validateEmail' className={'signUpButton'}>{validEmail}</label>
              <br/>
              <label>
                  <input className={"textField"}
                         type="email"
                      // event.target refers to the DOM that is triggered from an event, such as onChange, onClick, etc.
                      // event.target.value holds the value that is passed in to the input field from the onChange
                         placeholder={"Email-Address"}
                         onChange={(event) => handleChangeEmail(event)}
                  />
              </label>
              <label id='validateEmail' className={'signUpButton'}>{validEmail}</label>
              <br/>
              <label>
                  <input className={"textField"}
                         type="password"
                         placeholder={"Password"}
                         onChange={(event) => handleChangePass(event)}
                  />
              </label>

              <label id='validatePassword' className={'signUpButton'}>{validPass}</label>
              <br/>
              <br/>
              <div className={"passBox"}>
                  <label id='validSize' className={sizeInd ? "goodButton" : "badButton"}>{validSize}</label>
                  <br/>
                  <label id='validSpecial' className={specInd ? "goodButton" : "badButton"}>{validSpecial}</label>
                  <br/>
                  <label id='validNum' className={numInd ? "goodButton" : "badButton"}>{validNum}</label>
                  <br/>
                  <label id='validCaps' className={capInd ? "goodButton" : "badButton"}>{validCaps}</label>
              </div>
              <br/>
              <br/>
              <br/>

              <input id="signUpButton" type="submit" className={validReg ? "signUpButton" : "signUpButtonBad"}
                     value="Sign Up" disabled={true}/>
          </form>
          <div>
              <p>
                  <Link to="/login">
                      <button className={'signUpButton'}>Already have an account?</button>
                  </Link>
                  <br/>
                  <Link to="/reset-password">
                      <button className={'signUpButton'}>Forgot Password?</button>
                  </Link>
              </p>
          </div>
      </>
  );
};

export default RegisterForm;