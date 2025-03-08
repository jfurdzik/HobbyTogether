import React, {useState} from "react";
import "@mui/material/styles";
import { Button, TextField } from "@mui/material";
import NavBar from "./Navbar";
import {flexbox, fontFamily, positions} from "@mui/system";
import styles from "./styleguide.module.css";
import DeleteConfirm from "./DeleteConfirm";
import DeleteCancel from "./DeleteCancel";
import IncorrectUsernameFeedback from "./IncorrectUsernameFeedback";
import {Box, Fade} from '@mui/material';
import {Link} from "react-router-dom";
import styleIcon from "../assets/style.svg";
import infoIcon from "../assets/info.png";
import guidestyles from "./styleguide.module.css"


export const StyleGuide = () => {
    const [isVisible, setIsVisible] = useState(false); //state for the feedback component, initially false (hidden)
    const [inlineVisible, setInlineVisible] = useState(false);

    const [typoH1JSX, setTypoH1JSX] = useState(false);
    const [typoH1CSS, setTypoH1CSS] = useState(false);

    const [typoH2JSX, setTypoH2JSX] = useState(false);
    const [typoH2CSS, setTypoH2CSS] = useState(false);

    const [typoH3JSX, setTypoH3JSX] = useState(false);
    const [typoH3CSS, setTypoH3CSS] = useState(false);

    const [typoNJSX, setTypoNJSX] = useState(false);
    const [typoNCSS, setTypoNCSS] = useState(false);

    const [butAccentJSX, setbutAccentJSX] = useState(false);
    const [butAccentCSS, setbutAccentCSS] = useState(false);

    const [butGoodJSX, setbutGoodJSX] = useState(false);
    const [butGoodCSS, setbutGoodCSS] = useState(false);

    const [butBadJSX, setbutBadJSX] = useState(false);
    const [butBadCSS, setbutBadCSS] = useState(false);

    const [butInactiveJSX, setbutInactiveJSX] = useState(false);
    const [butInactiveCSS, setbutInactiveCSS] = useState(false);

    const [textFieldVisJSX, setTextFieldVisJSX] = useState(false);
    const [textFieldVisCSS, setTextFieldVisCSS] = useState(false);

    const [modalVisJSX, setModalVisJSX] = useState(false);
    const [modalVisCSS, setModalVisCSS] = useState(false);

    const [navigateJSX, setNavigateJSX] = useState(false);
    const [navigateCSS, setNavigateCSS] = useState(false);

    const [inlineJSX, setInlineJSX] = useState(false);
    const [inlineCSS, setInlineCSS] = useState(false);

    const [feedbackJSX, setFeedbackJSX] = useState(false);
    const [feedbackCSS, setFeedbackCSS] = useState(false);

    const [layoutJSX, setLayoutJSX] = useState(false);
    const [layoutCSS, setLayoutCSS] = useState(false);

    const [showUpdateMessage, setShowUpdateMessage] = useState(false);

    const showPopup = () => {
    setShowUpdateMessage(true);
    setTimeout(() => setShowUpdateMessage(false), 3000); // Hide after 3 seconds
  };

  return (
      <div>
          <div
              style={{
                  background: "white",
                  fontFamily: "'Fira Code', sans-serif",
                  lineHeight: "1.6",
                  padding: "20px",
                  textAlign: "left"
              }}
          >
              <h1 style={{position: "relative", left: "10%",}}>Style Guide</h1>


              <Box sx={{backgroundColor: "#e0e0e0", width: "100%", padding: "2vmin", borderRadius: "10px"}}>
                  <div style={{
                      backgroundColor: "#989898",
                      width: "11vw",
                      position: "relative",
                      left: "9%",
                      borderRadius: "20px",
                      marginBottom: "6vh",
                      marginTop: "2vh"
                  }}>
                      <h2 style={{position: "relative", left: "6%", fontSize: "2.5vw"}}>Colors</h2>
                  </div>

                  <p style={{position: "relative", left: "10%", fontSize: "3vmin", width: "80vw"}}> These are the standard colors for some elements of the website. However, other colors can be used for other functions, such as icons and page-specific buttons!</p>

                      <div style={{display: "flex", gap: "10px", position: "relative", left: "10%"}}>
                          <Box sx={{textAlign: "center"}}>
                              <div style={{
                                  backgroundColor: "#FFFFFF",
                                  border: "2px solid black",
                                  color: "black",
                                  padding: "20px",
                                  textAlign: "center",
                                  width: "8vw",
                                  fontSize: "3vmin"
                              }}>Primary
                              </div>
                              <text
                                  style={{
                                      position: "relative",
                                      left: "11.5%",
                                      fontSize: "2vw",
                                      marginRight: "5vw"
                                  }}>#FFFFFF
                              </text>
                          </Box>

                          <Box sx={{textAlign: "center"}}>
                              <div style={{
                                  backgroundColor: "#4A4E69",
                                  border: "2px solid black",
                                  color: "white",
                                  padding: "20px",
                                  textAlign: "center",
                                  width: "8vw",
                                  fontSize: "3vmin"
                              }}>Accent
                              </div>
                              <text
                                  style={{
                                      position: "relative",
                                      left: "10.5%",
                                      fontSize: "2vw",
                                      marginRight: "5vw"
                                  }}>#4A4E69
                              </text>
                          </Box>

                          <Box sx={{textAlign: "center"}}>
                              <div style={{
                                  backgroundColor: "#28a745",
                                  border: "2px solid black",
                                  color: "white",
                                  padding: "20px",
                                  textAlign: "center",
                                  width: "8vw",
                                  fontSize: "3vmin"
                              }}>Success
                              </div>
                              <text
                                  style={{
                                      position: "relative",
                                      left: "9.5%",
                                      fontSize: "2vw",
                                      marginRight: "5vw"
                                  }}>#28A745
                              </text>
                          </Box>

                          <Box sx={{textAlign: "center"}}>
                              <div style={{
                                  backgroundColor: "#dc3545",
                                  border: "2px solid black",
                                  color: "white",
                                  padding: "20px",
                                  textAlign: "center",
                                  width: "8vw",
                                  fontSize: "3vmin"
                              }}>Error
                              </div>
                              <text style={{
                                  position: "relative",
                                  left: "8%",
                                  fontSize: "2vw",
                                  marginRight: "5vw"
                              }}>#DC3545
                              </text>
                          </Box>
                      </div>

              </Box>

              <Box sx={{
                  backgroundColor: "#e0e0e0",
                  width: "100%", padding: "2vmin", borderRadius: "10px", marginTop: "10vh"
              }}>
                  <div style={{
                      backgroundColor: "#989898",
                      width: "18vw",
                      position: "relative",
                      left: "9%",
                      borderRadius: "20px",
                      marginBottom: "5vh",
                      marginTop: "5vh"
                  }}>
                      <h2 style={{position: "relative", left: "6%", fontSize: "2.5vw"}}>Typography</h2>
                  </div>

                  <p style={{position: "relative", left: "10%", fontSize: "3vmin", width: "80vw"}}> There is no defined usage for text size/weight/placement for elements on a page. Page titles/headings are placed based on the Figma Prototype and the specific layout of the page. The only defined aspect of text is the font, which is Fira Code Serif!</p>

                      <h1 style={{position: "relative", left: "10%", fontSize: "7vmin"}}>Heading 1: Fira Code Serif
                          7vmin</h1>


                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "1vh",
                          cursor: "pointer",
                      }} onClick={() => setTypoH1JSX(!typoH1JSX)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                      </div>

                      {typoH1JSX && (<div>
                              <Box sx={{
                                  position: 'relative',
                                  backgroundColor: "#202020",
                                  width: "80%",
                                  padding: "2vmin",
                                  borderRadius: "10px",
                                  marginTop: "1vh",
                                  marginBottom: "5vh",
                                  color: "white",
                                  left: '10%'
                              }}>

                  <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                    {`<h1 style={{position: "relative", left: "10%", fontSize: "7vmin"}}>Heading 1: Fira Code Serif 7vmin</h1>`}
                </code>
            </pre>
                              </Box></div>
                      )}

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setTypoH1CSS(!typoH1CSS)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                      </div>

                      {typoH1CSS && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "20vh",
                              color: "white",
                              left: '10%'
                          }}>

                  <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                    {`.h1{
  font-family: 'Fira Code', serif;
  font-size: 7vmin;
  font-weight: bold;
  }`}
                </code>
            </pre>
                          </Box></div>)}

                      <h2 style={{position: "relative", left: "10%", fontSize: "6vmin"}}>Heading 2: Fira Code Serif
                          6vmin</h2>

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "1vh",
                          cursor: "pointer"
                      }} onClick={() => setTypoH2JSX(!typoH2JSX)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                      </div>

                      {typoH2JSX && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "1vh",
                              marginBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                  <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                    {`<h2 style={{position: "relative", left: "10%", fontSize: "6vmin"}}>Heading 2: Fira Code Serif 6vmin</h2>`}
                </code>
            </pre>
                          </Box></div>)}


                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setTypoH2CSS(!typoH2CSS)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                      </div>

                      {typoH2CSS && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "20vh",
                              color: "white",
                              left: '10%'
                          }}>
                      <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                    {`.h2{
  font-family: 'Fira Code', serif;
  font-size: 6vmin;
  font-weight: bold;
  }`}
                </code>
            </pre>
                          </Box></div>)}

                      <h3 style={{position: "relative", left: "10%", fontSize: "5vmin"}}>Heading 3: Fira Code Serif
                          5vmin</h3>

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "1vh",
                          cursor: "pointer"
                      }} onClick={() => setTypoH3JSX(!typoH3JSX)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                      </div>

                      {typoH3JSX && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "1vh",
                              marginBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                  <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                    {`<h3 style={{position: "relative", left: "10%", fontSize: "5vmin"}}>Heading 3: Fira Code Serif 5vmin</h3>`}
                </code>
            </pre>
                          </Box></div>)}

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setTypoH3CSS(!typoH3CSS)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                      </div>

                      {typoH3CSS && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "20vh",
                              color: "white",
                              left: '10%'
                          }}>
                      <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                    {`.h3{
  font-family: 'Fira Code', serif;
  font-size: 5vmin;
  font-weight: bold;
  }`}
                </code>
            </pre>
                          </Box></div>)}

                      <p style={{position: "relative", left: "10%", fontSize: "3vmin"}}>Normal Text: : Fira Code Serif
                          3vmin</p>

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "1vh",
                          cursor: "pointer"
                      }} onClick={() => setTypoNJSX(!typoNJSX)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                      </div>

                      {typoNJSX && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "1vh",
                              marginBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                  <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                    {`<p style={{position: "relative", left: "10%", fontSize: "3vmin"}}>Normal Text: : Fira Code Serif 3vmin</p>`}
                </code>
            </pre>
                          </Box></div>)}

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setTypoNCSS(!typoNCSS)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                      </div>

                      {typoNCSS && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                      <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                    {`.h1{
  font-family: 'Fira Code', serif;
  font-size: 3vmin;
  }`}
                </code>
            </pre>
                          </Box></div>)}

              </Box>

              <Box sx={{
                  backgroundColor: "#e0e0e0",
                  width: "100%",
                  padding: "2vmin",
                  borderRadius: "10px",
                  marginTop: "10vh"
              }}>
                  <div style={{
                      backgroundColor: "#989898",
                      width: "13vw",
                      position: "relative",
                      left: "9%",
                      borderRadius: "20px",
                      marginBottom: "5vh",
                      marginTop: "5vh"
                  }}>
                      <h2 style={{position: "relative", left: "7%", fontSize: "2.5vw"}}>Buttons</h2>
                  </div>

                  <p style={{position: "relative", left: "10%", fontSize: "3vmin", width: "80vw"}}> This is the general format for buttons. Colors and text within the button can change based on the needs of the webpage!</p>


                      <input id="accentButton" type="submit" style={{position: "relative", left: "10%"}}
                             className={styles.accentButton}
                      />

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "3vh",
                          cursor: "pointer"
                      }} onClick={() => setbutAccentJSX(!butAccentJSX)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                      </div>

                      {butAccentJSX && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "1vh",
                              marginBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                  <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                            {`<input id="accentButton" type="submit" value="Submit" style={{position: "relative", left: "10%"}}
                   className={styles.accentButton}/>`}
                </code>
            </pre>
                          </Box></div>)}

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setbutAccentCSS(!butAccentCSS)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                      </div>

                      {butAccentCSS && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "20vh",
                              color: "white",
                              left: '10%'
                          }}>

                  <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                            {`
.accentButton {
  font-family: "Fira Code", serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-size: 3vmin;
  color: white;
  background-color: #4A4E69;
  border-radius: 100px;
  cursor: pointer;
  margin-right: 2vw;
  box-shadow: 2px 2px 2px dimgray;
  padding: 1vh 4vw;
}

.accentButton:hover {
  background-color: #393c51;
  box-shadow: 2px 2px 5px dimgray;
}

`}
                </code>
            </pre>
                          </Box></div>)}

                      <input id="goodButton" type="submit" value="Good" style={{position: "relative", left: "10%"}}
                             className={styles.goodButton}
                      />

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "3vh",
                          cursor: "pointer"
                      }} onClick={() => setbutGoodJSX(!butGoodJSX)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                      </div>

                      {butGoodJSX && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                      <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                            {`<input id="goodButton" type="submit" value="Good" style={{position: "relative", left: "10%"}}
                   className={styles.goodButton}/>`}
                </code>
            </pre>
                          </Box></div>)}

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setbutGoodCSS(!butGoodCSS)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                      </div>

                      {butGoodCSS && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "20vh",
                              color: "white",
                              left: '10%'
                          }}>

                      <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                            {`
.goodButton {
  font-family: "Fira Code", serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-size: 3.5vmin;
  color: white;
  background-color: #28A745;
  border-radius: 100px;
  cursor: pointer;
  margin-right: 2vw;
  box-shadow: 2px 2px 2px dimgray;
  padding: 1vh 5vw;
}

.goodButton:hover {
  background-color: #218738;
  box-shadow: 2px 2px 5px dimgray;
}
`}
                </code>
            </pre>

                          </Box></div>)}

                      <input id="badButton" type="submit" value="Bad" style={{position: "relative", left: "10%"}}
                             className={styles.badButton}
                      />

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "1vh",
                          cursor: "pointer"
                      }} onClick={() => setbutBadJSX(!butBadJSX)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                      </div>

                      {butBadJSX && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                  <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                            {`<input id="badButton" type="submit" value="Bad" style={{position: "relative", left: "10%"}}
                   className={styles.badButton}/>`}
                </code>
            </pre>
                          </Box></div>)}

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setbutBadCSS(!butBadCSS)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                      </div>

                      {butBadCSS && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "20vh",
                              color: "white",
                              left: '10%'
                          }}>
                      <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                            {`
.badButton {
  font-family: "Fira Code", serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-size: 3.5vmin;
  color: white;
  background-color: #DC3545;
  border-radius: 100px;
  cursor: pointer;
  margin-right: 2vw;
  box-shadow: 2px 2px 2px dimgray;
  padding: 1vh 5.5vw;
}

.badButton:hover {
  background-color: #c32e3c;
  box-shadow: 2px 2px 5px dimgray;
}
`}
                </code>
            </pre>
                          </Box></div>)}

                      <input id="inactiveButton" type="submit" value="Inactive"
                             style={{position: "relative", left: "10%"}}
                             className={styles.inactiveButton}
                      />

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "1vh",
                          cursor: "pointer"
                      }} onClick={() => setbutInactiveJSX(!butInactiveJSX)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                      </div>

                      {butInactiveJSX && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>
                  <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                            {`<input id="inactiveButton" type="submit" value="Inactive" style={{position: "relative", left: "10%"}}
                   className={styles.inactiveButton}/>`}
                </code>
            </pre>
                          </Box></div>)}

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setbutInactiveCSS(!butInactiveCSS)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                      </div>

                      {butInactiveCSS && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                  <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                            {`
.inactiveButton {
  font-family: "Fira Code", serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-size: 3.5vmin;
  color: #787878;
  background-color: #aaaaaa;
  border-radius: 100px;
  margin-right: 2vw;
  box-shadow: 2px 2px 2px dimgray;
  padding: 1vh 3vw;
}
`}
                </code>
            </pre>
                          </Box></div>)}
              </Box>


              <Box sx={{
                  backgroundColor: "#e0e0e0",
                  width: "100%",
                  padding: "2vmin",
                  borderRadius: "10px",
                  marginTop: "10vh"
              }}>
                  <div style={{
                      backgroundColor: "#989898",
                      width: "21vw",
                      position: "relative",
                      left: "9%",
                      borderRadius: "20px",
                      marginBottom: "5vh",
                      marginTop: "5vh"
                  }}>
                      <h2 style={{position: "relative", left: "6%", fontSize: "2.5vw"}}>Input Fields</h2>
                  </div>

                  <p style={{position: "relative", left: "10%", fontSize: "3vmin", width: "80vw"}}>Any user defined inputs, such as email, username, etc. should have a style box shown below. The placeholder text can change based on the input type.</p>

                      <input className={styles.textField}
                             style={{position: "relative", left: "10%"}}
                             type="text"
                             placeholder={"Enter Text"}/>

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setTextFieldVisJSX(!textFieldVisJSX)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                      </div>

                      {textFieldVisJSX && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                      <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                    {`<input className={styles.textField}
                         style={{position: "relative", left: "10%"}}
                         type="text"
                         placeholder={"Enter Text"}/>`}
                </code>
            </pre>
                          </Box></div>)}

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setTextFieldVisCSS(!textFieldVisCSS)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                      </div>

                      {textFieldVisCSS && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                      <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                    {`
.textField {
  font-family: "Fira Code", serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-size: large;
  color: #151515;
  background-color: #9d9dae;
  border-radius: 10px;
  padding: 5px 10px;
}`}
                </code>
            </pre>
                          </Box></div>)}

              </Box>


              <Box sx={{
                  backgroundColor: "#e0e0e0",
                  width: "100%",
                  padding: "2vmin",
                  borderRadius: "10px",
                  marginTop: "10vh"
              }}>
                  <div style={{
                      backgroundColor: "#989898",
                      width: "12vw",
                      position: "relative",
                      left: "9%",
                      borderRadius: "20px",
                      marginBottom: "5vh",
                      marginTop: "5vh"
                  }}>
                      <h2 style={{position: "relative", left: "11%", fontSize: "2.5vw"}}>Modals</h2>
                  </div>

                  <p style={{position: "relative", left: "10%", fontSize: "3vmin", width: "80vw"}}>The content, specific buttons, and size of the modal can change based upon what the modal is used for!</p>

                      <input type="submit" value="Modal Button"
                             style={{position: "relative", left: "10%", padding: "1vh 2vw"}}
                             className={styles.neutralButton}
                             onClick={() => setIsVisible(true)}/>
                      />

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setModalVisJSX(!modalVisJSX)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                      </div>

                      {modalVisJSX && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                  <pre style={{lineHeight: "1"}}>
                  <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>

                      {`const [isVisible, setIsVisible] = useState(false); 

        <input type="submit" value="Modal Button" style={{position: "relative", left: "10%", padding: "1vh 2vw"}}
                     className={styles.neutralButton}
                     onClick={() => setIsVisible(true)}/>
              />

              {isVisible && (<div id="myModal" className="delete-modal">
                  <div className="delete-modal-content">
                      <div id="deletemodalcontent">
                          <h3 style={{position: "relative", color: "black"}}> This is an Alt+F4 Modal!</h3>
                          <div className="menu-options">
                              <button className={styles.neutralButton} style={{position: "relative", top: "1vh"}}
                                      onClick={() => setIsVisible(false)}>Yes
                              </button>
                              <button className={styles.badButton} style={{position: "relative", top: "1vh"}}
                                      onClick={(e) => setIsVisible(false)}>No
                              </button>
                          </div>
                      </div>
                  </div>
              </div>)}`}

                  </code>
              </pre>

                          </Box></div>)}

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setModalVisCSS(!modalVisCSS)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                      </div>

                      {modalVisCSS && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "5vh",
                              marginBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                  <pre style={{lineHeight: "1"}}>
                  <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>

                      {`.delete-modal { /*the entire div including background*/
  position: fixed; /*put modal at top layer!*/
  top: 0; /*move modal to correct spot of screen*/
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0,0,0,0.5);
}

.delete-modal-content { /*the modal actual content*/
  background-color: white;
  color: red;
  border: 1px solid black;
  width: 50vw;
  height: 20vw;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  border-radius: 10px;
}`}

                  </code>
              </pre>

                          </Box></div>)}


                      {isVisible && (<div id="myModal" className="delete-modal">
                          <div className="delete-modal-content">
                              <div id="deletemodalcontent">
                                  <h3 style={{position: "relative", color: "black"}}> This is an Alt+F4 Modal!</h3>
                                  <div className="menu-options">
                                      <button className={styles.neutralButton}
                                              style={{position: "relative", top: "1vh"}}
                                              onClick={() => setIsVisible(false)}>Yes
                                      </button>
                                      <button className={styles.badButton} style={{position: "relative", top: "1vh"}}
                                              onClick={(e) => setIsVisible(false)}>No
                                      </button>
                                  </div>
                              </div>
                          </div>
                      </div>)}
              </Box>

              <Box sx={{
                  backgroundColor: "#e0e0e0",
                  width: "100%",
                      padding: "2vmin",
                      borderRadius: "10px",
                      marginTop: "10vh"
                  }}>
                      <div style={{
                          backgroundColor: "#989898",
                          width: "18vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "5vh",
                          marginTop: "5vh"
                      }}>
                          <h2 style={{position: "relative", left: "9%", fontSize: "2.5vw"}}>Navigation</h2>
                      </div>

                      <p style={{position: "relative", left: "10%", fontSize: "3vmin"}}> Navigation is done by the left
                          Navigation Bar seen on this page. To add a new route tab. <br/> You only
                          need to add a new list element to the UL that represents the navigation bar
                          in <br/> NavBar.jsx.
                          The route for the Style Guide is shown as an example below! A visual <br/>representation of
                          the
                          button is also shown. </p>

                      <Link style={{textDecoration: "none"}} to="/styleguide">
                          <button style={{
                              textDecoration: "none",
                              position: "relative",
                              height: "15vh",
                              width: "7vw",
                              padding: "10px 20px",
                              backgroundColor: "#4A4E69",
                              color: "black",
                              cursor: "pointer",
                              left: "10%",
                              fontSize: "3vmin",
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: "center",
                              justifyContent: "center",
                              fontFamily: "Fira Code, serif"
                          }}>
                              <img style={{height: "4vh", width: "4vw", marginBottom: "2vh"}} src={styleIcon}
                                   onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.2)"}
                                   onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}/>
                              Style
                          </button>
                      </Link>

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setNavigateJSX(!navigateJSX)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                      </div>

                      {navigateJSX && ( <div>
                      <Box sx={{
                          position: 'relative',
                          backgroundColor: "#202020",
                          width: "80%",
                          padding: "2vmin",
                          borderRadius: "10px",
                          marginTop: "5vh",
                          marginBottom: "5vh",
                          color: "white",
                          left: '10%'
                      }}>

                  <pre style={{lineHeight: "1"}}>
                      <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                          {`<li className="pm admin">
          <Link to="/styleguide">
            <img
                src={styleIcon}
                className="sidenav-icon"
                alt="Style"
                title="Style"
            />
          </Link>
          Style
        </li>`}
                      </code>
                  </pre>
                      </Box> </div>)}

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={()=> setNavigateCSS(!navigateCSS)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                      </div>

                      {navigateCSS && ( <div>

                      <Box sx={{
                          position: 'relative',
                          backgroundColor: "#202020",
                          width: "80%",
                          padding: "2vmin",
                          borderRadius: "10px",
                          marginTop: "5vh",
                          marginBottom: "5vh",
                          color: "white",
                          left: '10%'
                      }}>

                  <pre style={{lineHeight: "1"}}>
                      <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                          {`.sidenav{
  /* need to specify some position other than static, so height can apply.
     Fixed works since it will stay fixed to the side - 0 from both left and top. */
  position:fixed;
  left:0px;
  top:0px;
  height:100%;
  width: 120px;
  overflow: scroll;
  /* internally to this container, we want to use flex positioning of the menu elements */
  display:flex;
  z-index: 100;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  background-color: #4A4E69;
  transition: width 0.3s ease-in-out;
}


.sidenav ul{
   list-style-type: none;
   padding:5px;
   margin:0px;
   margin-top: 40px;
}

.sidenav-icon {
  width: 40px;
  height: 40px;

  margin-bottom: 15px;
  cursor: pointer;
  transition: transform 0.2s ease-in-out, background-color 0.3s ease;
}

/* Hover effect */
.sidenav-icon:hover {
  background-color: #4A4E69; /* Light overlay effect */
  transform: scale(1.1); /* Slightly enlarges the icon */
}

/* Active (click) effect */
.sidenav-icon:active {
  background-color: rgba(255, 255, 255, 0.4); /* Darker overlay when clicked */
  transform: scale(0.9); /* Shrinks slightly to simulate a press effect */
  margin-bottom: 5px;
  display: block;
}
.sidenav li {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 18px;
  margin-bottom: 15px;
  width: 100%;
}`}
                      </code>
                  </pre>
                      </Box></div>)}

                  </Box>

                  <Box sx={{
                      backgroundColor: "#e0e0e0",
                      width: "100%",
                      padding: "2vmin",
                      borderRadius: "10px",
                      marginTop: "10vh",
                      paddingBottom: "10vh"
                  }}>
                      <div style={{
                          backgroundColor: "#989898",
                          width: "31vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "5vh",
                          marginTop: "5vh",
                      }}>
                          <h2 style={{position: "relative", left: "6%", fontSize: "2.5vw"}}>Inline Information</h2>
                      </div>

                      <p style={{position: "relative", left: "10%", fontSize: "3vmin"}}>Here demonstrates an icon, that
                          when
                          hovered over provides a helpful inline annotation.</p>

                      <div className={styles.container}>
                          {inlineVisible && (
                              <div className={styles.popup}>
                                  Inline information can be placed here.
                              </div>
                          )}

                          <button
                              style={{backgroundColor: "transparent", height: "4vh", width: "2vw"}}
                              className={styles.popupTrigger}
                              onMouseEnter={() => setInlineVisible(true)}
                              onMouseLeave={() => setInlineVisible(false)}
                          >
                              <img style={{height: "4vh", width: "2vw"}} src={infoIcon}/>
                          </button>

                      </div>


                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "5vh",
                          cursor: "pointer"
                      }} onClick={() => setInlineJSX(!inlineJSX)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                      </div>

                      {inlineJSX && ( <div>
                      <Box sx={{
                          position: 'relative',
                          backgroundColor: "#202020",
                          width: "80%",
                          padding: "2vmin",
                          borderRadius: "10px",
                          marginTop: "1vh",
                          paddingBottom: "5vh",
                          color: "white",
                          left: '10%'
                      }}>

                  <pre style={{lineHeight: "1"}}>
                      <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                          {`const [inlineVisible, setInlineVisible] = useState(false);

<div className={styles.container}>
             {inlineVisible && (
             <div className={styles.popup}>
                   Inline information can be placed here.
            </div>)}

            <button
                   style={{backgroundColor: "transparent", height: "4vh", width: "2vw"}}
                   className={styles.popupTrigger}
                   onMouseEnter={() => setInlineVisible(true)}
                   onMouseLeave={() => setInlineVisible(false)}>
                   <img style={{height: "4vh", width: "2vw"}} src={infoIcon}/>
            </button>
        </div>`}
                      </code>
                  </pre>

                      </Box></div>)}

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer",
                      }} onClick={() => setInlineCSS(!inlineCSS)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                      </div>

                      {inlineCSS && ( <div>
                      <Box sx={{
                          position: 'relative',
                          backgroundColor: "#202020",
                          width: "80%",
                          padding: "2vmin",
                          borderRadius: "10px",
                          marginTop: "1vh",
                          paddingBottom: "5vh",
                          color: "white",
                          left: '10%'
                      }}>

                  <pre style={{lineHeight: "1"}}>
                      <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                          {`.container {
  position: relative;
  left: 10%;
  display: inline-block;
}

.popup-trigger {
  cursor: pointer;
  background-color: transparent;
  height: 4vh;
  width: 2vw;
}

.popup {
  position: absolute;
  bottom: 100%;
  background-color: #202020;
  color: #bcbcbc;
  padding: 2vmin;
  border-radius: 5px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  width: 20vw;
  height: 5vh;
  text-align: center;
  z-index: 100;
  font-size: 2vmin;
  opacity: 90%;
}`}
                      </code>
                  </pre>

                      </Box> </div>)}
                  </Box>

              <Box sx={{
                  backgroundColor: "#e0e0e0",
                  width: "100%",
                  padding: "2vmin",
                  borderRadius: "10px",
                  marginTop: "10vh",
                  paddingBottom: "10vh"
              }}>
                  <div style={{
                      backgroundColor: "#989898",
                      width: "31vw",
                      position: "relative",
                      left: "9%",
                      borderRadius: "20px",
                      marginTop: "5vh",
                  }}>
                      <h2 style={{position: "relative", left: "6%", fontSize: "2.5vw"}}>Feedback</h2>
                  </div>

                  <p style={{position: "relative", left: "10%", fontSize: "3vmin", width: "80vw"}}>The placement and content of the feedback popup can change based upon what the feedback is used to indicate. Examples of such could be error-indicating feedbacks, as well as if the inclusion of icons is needed!</p>

                      <input type="submit" value="Feedback Button"
                             style={{position: "relative", left: "10%", padding: "1vh 2vw"}}
                             className={styles.neutralButton}
                             onClick={() => showPopup()}/>
                      />

                      <Fade in={showUpdateMessage} timeout={500}>
                          <Box sx={{
                              backgroundColor: "#28A745",
                              display: "inline-block",
                              padding: "1vmin",
                              paddingTop: "0.5vmin",
                              paddingBottom: "0.5vmin",
                              borderRadius: "10px",
                              marginTop: "10vh",
                              position: "relative",
                              left: "10%",
                              fontFamily: "Fira Code, serif",
                              transition: "ease-in-out",
                              boxShadow: "2px 2px 2px dimgrey"
                          }}>
                              <p style={{color: "white"}}>This is a success feedback popup.</p>
                          </Box>
                      </Fade>


                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "5vh",
                          cursor: "pointer"
                      }} onClick={() => setFeedbackJSX(!feedbackJSX)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                      </div>

                      {feedbackJSX && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "1vh",
                              paddingBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                  <pre style={{lineHeight: "1"}}>
                      <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                          {`const [showUpdateMessage, setShowUpdateMessage] = useState(false);

    const showPopup = () => {
    setShowUpdateMessage(true);
    setTimeout(() => setShowUpdateMessage(false), 3000); // Hide after 3 seconds
  };
    
<input type="submit" value="Feedback Button"
                         style={{position: "relative", left: "10%", padding: "1vh 2vw"}}
                         className={styles.neutralButton}
                         onClick={() => showPopup()}/>
                  />

                  <Fade in={showUpdateMessage} timeout={500}>
                      <Box sx={{
                          backgroundColor: "#28A745",
                          display: "inline-block",
                          padding: "1vmin",
                          paddingTop: "0.5vmin",
                          paddingBottom: "0.5vmin",
                          borderRadius: "10px",
                          marginTop: "10vh",
                          position: "relative",
                          left: "10%",
                          fontFamily: "Fira Code, serif",
                          transition: "ease-in-out",
                          boxShadow: "2px 2px 2px dimgrey"
                      }}>
                          <p style={{color: "white"}}>This is a success feedback popup.</p>
                      </Box>
                      </Fade>`}
                      </code>
                  </pre>

                          </Box></div>)}

                      <div style={{
                          backgroundColor: "#989898",
                          width: "5vw",
                          position: "relative",
                          left: "9%",
                          borderRadius: "20px",
                          marginBottom: "1vh",
                          marginTop: "10vh",
                          cursor: "pointer"
                      }} onClick={() => setFeedbackCSS(!feedbackCSS)}>
                          <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                      </div>

                      {feedbackCSS && (<div>
                          <Box sx={{
                              position: 'relative',
                              backgroundColor: "#202020",
                              width: "80%",
                              padding: "2vmin",
                              borderRadius: "10px",
                              marginTop: "1vh",
                              paddingBottom: "5vh",
                              color: "white",
                              left: '10%'
                          }}>

                  <pre style={{lineHeight: "1"}}>
                      <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                          {`No CSS used! All styling is done through MUI!`}
                      </code>
                  </pre>

                          </Box></div>)}
              </Box>

              <Box sx={{
                  backgroundColor: "#e0e0e0",
                  width: "100%",
                  padding: "2vmin",
                  borderRadius: "10px",
                  marginTop: "10vh",
                  paddingBottom: "10vh"
              }}>
                  <div style={{
                      backgroundColor: "#989898",
                      width: "31vw",
                      position: "relative",
                      left: "9%",
                      borderRadius: "20px",
                      marginTop: "5vh",
                  }}>
                      <h2 style={{position: "relative", left: "6%", fontSize: "2.5vw"}}>Layout</h2>
                  </div>

                  <p style={{position: "relative", left: "10%", fontSize: "3vmin", width: "80vw"}}> There is no defined layout for all the pages. The basic layout for all pages is a column style, scrollable webpage. However, every page is rendered with the navigation bar, which is imported in the App.jsx file. The navigation bar allows the user to click to different pages.</p>

                  <div style={{
                      backgroundColor: "#989898",
                      width: "5vw",
                      position: "relative",
                      left: "9%",
                      borderRadius: "20px",
                      marginBottom: "1vh",
                      marginTop: "5vh",
                      cursor: "pointer"
                  }} onClick={() => setLayoutJSX(!layoutJSX)}>
                      <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>JSX</h3>
                  </div>

                  {layoutJSX && (<div>
                      <Box sx={{
                          position: 'relative',
                          backgroundColor: "#202020",
                          width: "80%",
                          padding: "2vmin",
                          borderRadius: "10px",
                          marginTop: "1vh",
                          paddingBottom: "5vh",
                          color: "white",
                          left: '10%'
                      }}>

                  <pre style={{lineHeight: "1"}}>
                      <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                          {`import Navbar from "./Component/Navbar";`}
                      </code>
                  </pre>

                      </Box></div>)}

                  <div style={{
                      backgroundColor: "#989898",
                      width: "5vw",
                      position: "relative",
                      left: "9%",
                      borderRadius: "20px",
                      marginBottom: "1vh",
                      marginTop: "10vh",
                      cursor: "pointer"
                  }} onClick={() => setLayoutCSS(!layoutCSS)}>
                      <h3 style={{position: "relative", left: "10%", fontSize: "2vw"}}>CSS</h3>
                  </div>

                  {layoutCSS && (<div>
                      <Box sx={{
                          position: 'relative',
                          backgroundColor: "#202020",
                          width: "80%",
                          padding: "2vmin",
                          borderRadius: "10px",
                          marginTop: "1vh",
                          paddingBottom: "5vh",
                          color: "white",
                          left: '10%'
                      }}>

                  <pre style={{lineHeight: "1"}}>
                      <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                          {`No defined CSS for the column style! `}
                      </code>
                  </pre>

                      </Box></div>)}
              </Box>


          </div>
      </div>
  )
      ;
};

export default StyleGuide;
