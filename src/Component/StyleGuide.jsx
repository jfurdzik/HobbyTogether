import React from "react";
import "@mui/material/styles";
import { Button, TextField } from "@mui/material";
import { Home, Search, Delete, Refresh, Download } from "@mui/icons-material";
import NavBar from "./Navbar";
import {positions} from "@mui/system";
import "./styleguide.css";

export const StyleGuide = () => {
  return (
    <div>
        <div
            style={{
                background: "linear-gradient(to right, #b3b3b3 0.1%, #ffffff 99.9%)",
                fontFamily: "'Fira Code', sans-serif",
                lineHeight: "1.6",
                padding: "20px",
                textAlign: "left"
            }}
        >
            <h1 style={{position: "relative", left: "10%",}}>Style Guide</h1>


            <div style={{
                backgroundColor: "#989898",
                width: "11vw",
                position: "relative",
                left: "9%",
                borderRadius: "20px",
                marginBottom: "5vh",
                marginTop: "8vh"
            }}>
                <h2 style={{position: "relative", left: "6%", fontSize: "2.5vw"}}>Colors</h2>
            </div>

            <div style={{display: "flex", gap: "10px", position: "relative", left: "10%"}}>
                <div style={{
                    backgroundColor: "#FFFFFF",
                    border: "2px solid black",
                    color: "black",
                    padding: "20px",
                    textAlign: "center",
                    width: "8vw"
                }}>Primary
                </div>
                <div style={{
                    backgroundColor: "#4A4E69",
                    border: "2px solid black",
                    color: "white",
                    padding: "20px",
                    textAlign: "center",
                    width: "8vw"
                }}>Accent
                </div>
                <div style={{
                    backgroundColor: "#28a745",
                    border: "2px solid black",
                    color: "white",
                    padding: "20px",
                    textAlign: "center",
                    width: "8vw"
                }}>Success
                </div>
                <div style={{
                    backgroundColor: "#dc3545",
                    border: "2px solid black",
                    color: "white",
                    padding: "20px",
                    textAlign: "center",
                    width: "8vw"
                }}>Error
                </div>
            </div>
            <text style={{position: "relative", left: "11.5%", fontSize: "2vw", marginRight: "5vw"}}>#FFFFFF</text>
            <text style={{position: "relative", left: "10.5%", fontSize: "2vw", marginRight: "5vw"}}>#4A4E69</text>
            <text style={{position: "relative", left: "9.5%", fontSize: "2vw", marginRight: "5vw"}}>#28A745</text>
            <text style={{position: "relative", left: "8%", fontSize: "2vw", marginRight: "5vw"}}>#DC3545</text>

            <div style={{
                backgroundColor: "#989898",
                width: "18vw",
                position: "relative",
                left: "9%",
                borderRadius: "20px",
                marginBottom: "5vh",
                marginTop: "12vh"
            }}>
                <h2 style={{position: "relative", left: "6%", fontSize: "2.5vw"}}>Typography</h2>
            </div>

            <h1 style={{position: "relative", left: "10%", fontSize: "7vmin"}}>Heading 1: Fira Code Serif 7vmin</h1>
            <h2 style={{position: "relative", left: "10%", fontSize: "6vmin"}}>Heading 2: Fira Code Serif 6vmin</h2>
            <h3 style={{position: "relative", left: "10%", fontSize: "5vmin"}}>Heading 3: Fira Code Serif 5vmin</h3>
            <p style={{position: "relative", left: "10%", fontSize: "3vmin"}}>Normal Text: : Fira Code Serif 3vmin</p>

            <div style={{
                backgroundColor: "#989898",
                width: "13vw",
                position: "relative",
                left: "9%",
                borderRadius: "20px",
                marginBottom: "5vh",
                marginTop: "12vh"
            }}>
                <h2 style={{position: "relative", left: "7%", fontSize: "2.5vw"}}>Buttons</h2>
            </div>


            <input id="signUpButton" type="submit" style={{position: "relative", left: "10%"}}
                   className={"signUpButton"}
            />

            <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                            {`<input id="signUpButton" type="submit" value="Submit" style={{position: "relative", left: "10%"}}
                   className={"signUpButton"}/>`}
                </code>
            </pre>

            <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                            {`.signUpButton {
  font-family: "Fira Code", serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-size: 3.5vmin;
  color: white;
  background-color: #4A4E69;
  border-radius: 100px;
  padding-left: 0.5vw;
  padding-right: 0.5vw;
  cursor: pointer;
  height: 7vh;
  width: 15vw;
  margin-right: 2vw;
  box-shadow: 2px 2px 2px dimgray;
}

.signUpButton:hover {
  background-color: #393c51;
  box-shadow: 2px 2px 5px dimgray;
}
`}
                </code>
            </pre>

            <input id="goodButton" type="submit" value="Good" style={{position: "relative", left: "10%"}}
                   className={"goodButton"}
            />

            <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                            {`<input id="goodButton" type="submit" value="Good" style={{position: "relative", left: "10%"}}
                   className={"goodButton"}/>`}
                </code>
            </pre>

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
  padding-left: 0.5vw;
  padding-right: 0.5vw;
  cursor: pointer;
  height: 7vh;
  width: 15vw;
  margin-right: 2vw;
  box-shadow: 2px 2px 2px dimgray;
}

.goodButton:hover {
  background-color: #218738;
  box-shadow: 2px 2px 5px dimgray;
}
`}
                </code>
            </pre>

            <input id="badButton" type="submit" value="Bad" style={{position: "relative", left: "10%"}}
                   className={"badButton"}
            />

            <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                            {`<input id="badButton" type="submit" value="Bad" style={{position: "relative", left: "10%"}}
                   className={"badButton"}/>`}
                </code>
            </pre>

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
  padding-left: 0.5vw;
  padding-right: 0.5vw;
  cursor: pointer;
  height: 7vh;
  width: 15vw;
  margin-right: 2vw;
  box-shadow: 2px 2px 2px dimgray;
}

.badButton:hover {
  background-color: #c32e3c;
  box-shadow: 2px 2px 5px dimgray;
}
`}
                </code>
            </pre>

            <input id="inactiveButton" type="submit" value="Inactive" style={{position: "relative", left: "10%"}}
                   className={"inactiveButton"}
            />

            <pre style={{lineHeight: "1"}}>
                <code style={{position: "relative", left: "10%", fontSize: "2vmin"}}>
                            {`<input id="inactiveButton" type="submit" value="Inactive" style={{position: "relative", left: "10%"}}
                   className={"inactiveButton"}/>`}
                </code>
            </pre>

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
  padding-left: 0.5vw;
  padding-right: 0.5vw;
  height: 7vh;
  width: 15vw;
  margin-right: 2vw;
  box-shadow: 2px 2px 2px dimgray;
}
`}
                </code>
            </pre>


            <div style={{
                backgroundColor: "#989898",
                width: "21vw",
                position: "relative",
                left: "9%",
                borderRadius: "20px",
                marginBottom: "5vh",
                marginTop: "12vh"
            }}>
                <h2 style={{position: "relative", left: "6%", fontSize: "2.5vw"}}>Input Fields</h2>
            </div>

            <input className={"textField"}
                   style={{position: "relative", left: "10%"}}
                   type="text"
                   placeholder={"Enter Text"}
            />

        </div>
    </div>
  );
};

export default StyleGuide;
