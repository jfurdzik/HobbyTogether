import React, {useState} from "react";
import NavBar from "./Navbar";
import styles from "./styleguide.module.css";
import DeleteConfirm from "./DeleteConfirm";
import DeleteCancel from "./DeleteCancel";
import IncorrectUsernameFeedback from "./IncorrectUsernameFeedback";
import {Link} from "react-router-dom";
import infoIcon from "../assets/info.png";
import guidestyles from "./styleguide.module.css"
import styleIcon from "./images/styleIcon.png"


export const StyleGuide = () => {
    const [modal, setModal] = useState(false);
    const [selectMenu, setSelectMenu] = useState(false);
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

    const [textField, setTextField] = useState("");

    const [modalVisJSX, setModalVisJSX] = useState(false);
    const [modalVisCSS, setModalVisCSS] = useState(false);

    const [navigateJSX, setNavigateJSX] = useState(false);
    const [navigateCSS, setNavigateCSS] = useState(false);

    const [inlineJSX, setInlineJSX] = useState(false);
    const [inlineCSS, setInlineCSS] = useState(false);

    const [feedbackPosJSX, setFeedbackPosJSX] = useState(false);
    const [feedbackPosCSS, setFeedbackPosCSS] = useState(false);

    const [feedbackNegJSX, setFeedbackNegJSX] = useState(false);
    const [feedbackNegCSS, setFeedbackNegCSS] = useState(false);

    const [layoutJSX, setLayoutJSX] = useState(false);
    const [layoutCSS, setLayoutCSS] = useState(false);

    const [feedbackPositive, setFeedbackPositive] = useState(false);

    const handleFeedbackPositive = () => {
        setFeedbackPositive(true); // Fade in

        // Fade out after 3 seconds
        setTimeout(() => {
            setFeedbackPositive(false);
        }, 3000);
    };

    const [feedbackNegative, setFeedbackNegative] = useState(false);

    const handleFeedbackNegative = () => {
        setFeedbackNegative(true); // Fade in

        // Fade out after 3 seconds
        setTimeout(() => {
            setFeedbackNegative(false);
        }, 3000);
    };

  return (<div style = {{overflowY: "scroll"}}>
      <div className = {styles.header}>Style Guide</div>
      <div className={styles.page}>

          <div className={styles.contentBox}>
              <div className={styles.contentTitle}>Colors</div>
              <div className={styles.contentRow}>
              <div className={styles.accentLightColor}>Light Accent #4A4E69</div>
              <div className={styles.accentDarkColor}>Dark Accent #4A4E69</div>
              <div className={styles.successColor}>Success #28A745</div>
              <div className={styles.failColor}>Fail #DC3545</div>
              </div>
          </div>

          <div className = {styles.contentBox}>
              <div className={styles.contentTitle}>Typography</div>

              <div className={styles.descriptionText}>There is no defined usage for
                  text size/weight/placement for elements on a page. Page titles/headings are placed based on the
                  Figma Prototype and the specific layout of the page. The only defined aspect of text is the font,
                  which is Fira Code Serif! <br/><br/></div>

              <div className = {styles.headerTypo}>Header 1 Fira Code Serif 7.5vmin</div>
              <div className = {styles.header2Typo}>Header 2 Fira Code Serif 6vmin</div>
              <div className = {styles.header3Typo}>Header 3 Fira Code Serif 4vmin</div>
              <div className = {styles.headerNormal}>Normal Fira Code Serif 3vmin</div>

              <button className={styles.codeButton} onClick={() => setTypoH1JSX(!typoH1JSX)}>JSX</button>

              {typoH1JSX && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`<div className = {styles.headerTypo}>Header 1 Fira Code Serif 7.5vmin</div>
<div className = {styles.header2Typo}>Header 2 Fira Code Serif 6vmin</div>
<div className = {styles.header3Typo}>Header 3 Fira Code Serif 4vmin</div>
<div className = {styles.headerNormal}>Normal Fira Code Serif 3vmin</div>`}
                        </code>
                     </pre>

                  </div>
              )}

              <button className={styles.codeButton} onClick={() => setTypoH1CSS(!typoH1CSS)}>CSS</button>

              {typoH1CSS && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`
.headerTypo, .header2Typo, .header3Typo, .headerNormal{
  font-family: "Fira Code", serif;
  font-optical-sizing: auto;
  font-style: normal;
  box-shadow: 2px 2px 2px dimgray;
  background-color: white;
  border-radius: 10px;
  padding: 20px;
  color: black;
  margin-bottom: 20px;
  text-align: left;
}

.headerTypo{
  font-size: 7.5vmin;
}

.header2Typo{
  font-size: 6vmin;
}

.header3Typo{
  font-size: 4vmin;
}

.headerNormal{
  font-size: 3vmin;
}`}
                        </code>
                     </pre>

                  </div>
              )}

          </div>

          <div className = {styles.contentBox}>
              <div className={styles.contentTitle}>Buttons</div>

              <div className={styles.descriptionText}>This is the general format for buttons. Colors and text within the button can change based on the needs of the webpage!<br/><br/></div>

              <button className = {styles.accentButton}>Accent</button>

              <button className={styles.codeButton} onClick={() => setbutAccentJSX(!butAccentJSX)}>JSX</button>

              {butAccentJSX && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`<button className = {styles.accentButton}>Accent</button>`}
                        </code>
                     </pre>

                  </div>
              )}

              <button className={styles.codeButton} onClick={() => setbutAccentCSS(!butAccentCSS)}>CSS</button>

              {butAccentCSS && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`.accentButton{
  font-family: "Fira Code", serif;
  font-optical-sizing: auto;
  font-style: normal;
  border-radius: 100px;
  cursor: pointer;
  box-shadow: 2px 2px 2px dimgray;
  padding: 10px 15px;
  margin-right: 2vw;
  font-size: 3.5vmin;
  width: 15vw;
  margin-bottom: 10px;
  text-shadow: 0px 2px 3px #000000;
  color: white;
  background-color: #4A4E69;
}

.accentButton:hover {
  background-color: #393c51;
  box-shadow: 2px 2px 5px dimgray;
}`}
                        </code>
                     </pre>

                  </div>
              )}


              <button className = {styles.goodButton}>Good</button>


              <button className={styles.codeButton} onClick={() => setbutGoodJSX(!butGoodJSX)}>JSX</button>

              {butGoodJSX && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`<button className = {styles.goodButton}>Good</button>`}
                        </code>
                     </pre>

                  </div>
              )}

              <button className={styles.codeButton} onClick={() => setbutGoodCSS(!butGoodCSS)}>CSS</button>

              {butGoodCSS && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`.goodButton{
  font-family: "Fira Code", serif;
  font-optical-sizing: auto;
  font-style: normal;
  border-radius: 100px;
  cursor: pointer;
  box-shadow: 2px 2px 2px dimgray;
  padding: 10px 15px;
  margin-right: 2vw;
  font-size: 3.5vmin;
  width: 15vw;
  margin-bottom: 10px;
  text-shadow: 0px 2px 3px #000000;
  color: white;
  background-color: #28A745;
  
  .goodButton:hover {
  background-color: #218738;
  box-shadow: 2px 2px 5px dimgray;
}`}
                        </code>
                     </pre>

                  </div>
              )}


              <button className = {styles.badButton}>Bad</button>

              <button className={styles.codeButton} onClick={() => setbutBadJSX(!butBadJSX)}>JSX</button>

              {butBadJSX && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`<button className = {styles.badButton}>Bad</button>`}
                        </code>
                     </pre>

                  </div>
              )}

              <button className={styles.codeButton} onClick={() => setbutBadCSS(!butBadCSS)}>CSS</button>

              {butBadCSS && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`.badButton{
  font-family: "Fira Code", serif;
  font-optical-sizing: auto;
  font-style: normal;
  border-radius: 100px;
  cursor: pointer;
  box-shadow: 2px 2px 2px dimgray;
  padding: 10px 15px;
  margin-right: 2vw;
  font-size: 3.5vmin;
  width: 15vw;
  margin-bottom: 10px;
  text-shadow: 0px 2px 3px #000000;
  color: white;
  background-color: #DC3545;
  
.badButton:hover {
  background-color: #c32e3c;
  box-shadow: 2px 2px 5px dimgray;
}`}
                        </code>
                     </pre>

                  </div>
              )}

              <div className = {styles.inactiveButton}>Inactive</div>

              <button className={styles.codeButton} onClick={() => setbutInactiveJSX(!butInactiveJSX)}>JSX</button>

              {butInactiveJSX && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`<button className = {styles.inactiveButton}>Inactive</button>`}
                        </code>
                     </pre>

                  </div>
              )}

              <button className={styles.codeButton} onClick={() => setbutInactiveCSS(!butInactiveCSS)}>CSS</button>

              {butInactiveCSS && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`.inactiveButton{
  font-family: "Fira Code", serif;
  font-optical-sizing: auto;
  font-style: normal;
  border-radius: 100px;
  box-shadow: 2px 2px 2px dimgray;
  padding: 10px 15px;
  margin-right: 2vw;
  font-size: 3.5vmin;
  width: 15vw;
  margin-bottom: 10px;
  cursor: auto;
  color: #787878;
  background-color: #aaaaaa;
  text-shadow: none;
}
`}
                        </code>
                     </pre>

                  </div>
              )}

          </div>

          <div className={styles.contentBox}>
              <div className = {styles.contentTitle}>Input Fields</div>

              <text className = {styles.descriptionText}>Any user defined inputs, such as email, username, etc. should have a style box shown below. The placeholder text can change based on the input type.</text>

              <input className={styles.textField} type="text" onChange={(e) => setTextField(e.target.value)} placeholder="Enter Text"/>

              <button className={styles.codeButton} onClick={() => setTextFieldVisJSX(!textFieldVisJSX)}>JSX</button>

              {textFieldVisJSX && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`<input className={styles.textField} type="text" onChange={(e) => setTextField(e.target.value)} placeholder="Enter Text"/>`}
                        </code>
                     </pre>

                  </div>
              )}

              <button className={styles.codeButton} onClick={() => setTextFieldVisCSS(!textFieldVisCSS)}>CSS</button>

              {textFieldVisCSS && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`.textField {
  font-family: "Fira Code", serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-size: large;
  color: #151515;
  background-color: #9d9dae;
  border-radius: 10px;
  padding: 5px 10px;
  min-width: 150px;
}`}
                        </code>
                     </pre>

                  </div>
              )}

          </div>

          <div className = {styles.contentBox}>
              <div className = {styles.contentTitle}>Modal</div>

              <div className = {styles.descriptionText}>The content, specific buttons, and size of the modal can change based upon what the modal is used for! <br/><br/></div>

              <button className={styles.accentButton} onClick={() => setModal(!modal)}>Modal Button</button>

              {modal && (
                  <div>
                    <div className = {styles.modalOverlay}></div>
                    <div className = {styles.modalBox}>
                        <text className={styles.header3Typo} style = {{boxShadow: "none"}}>This is a modal!</text>
                        <button className={styles.goodButton} onClick={() => setModal(!modal)}>Done</button>
                    </div>
                  </div>
              )}

              <button className={styles.codeButton} onClick={() => setModalVisJSX(!modalVisJSX)}>JSX</button>

              {modalVisJSX && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`<button className={styles.accentButton} onClick={() => setModal(!modal)}>Modal Button</button>

{modal && (
    <div>
        <div className = {styles.modalOverlay}></div>
        <div className = {styles.modalBox}>
            <text className={styles.header3Typo} style = {{boxShadow: "none"}}>This is a modal!</text>
            <button className={styles.goodButton} onClick={() => setModal(!modal)}>Done</button>
        </div>
    </div>)}`}
                        </code>
                     </pre>

                  </div>
              )}

              <button className={styles.codeButton} onClick={() => setModalVisCSS(!modalVisCSS)}>CSS</button>

              {modalVisCSS && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`.modalOverlay{
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: black;
  opacity: 50%;
  z-index: 1000000;
}

.modalBox {
  position: fixed;
  width: 50%;
  height: 50%;
  top: 25%;
  left: 25%;
  background: white;
  z-index: 1000001;
  opacity: 100%;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}`}
                        </code>
                     </pre>

                  </div>
              )}

          </div>

          <div className={styles.contentBox}>
              <div className = {styles.contentTitle}>Navigation</div>
              <text className = {styles.descriptionText}>Navigation is done by the left
                  Navigation Bar seen on this page. To add a new route tab. You only
                  need to add a new list element to the UL that represents the navigation bar
                  in NavBar.jsx. The route for the Style Guide is shown as an example below! A visual representation of
                  the button is also shown.<br/><br/></text>

              <button className={selectMenu ? styles.selectedButton : styles.menuButton} onClick={() => setSelectMenu(!selectMenu)}> <img src = {styleIcon}/> Style</button>

              <button className={styles.codeButton} onClick={() => setNavigateJSX(!navigateJSX)}>JSX</button>

              {navigateJSX && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`<div className = {selectedButton === "Style"? styles.selectedButton : styles.menuButton} onClick={() => {handleNav("/styleguide")}}>
<Link to="/styleguide"><img src={styleIcon} alt="Style" title="Style" /></Link> Style </div>`}
                        </code>
                     </pre>

                  </div>
              )}

              <button className={styles.codeButton} onClick={() => setNavigateCSS(!navigateCSS)}>CSS</button>

              {navigateCSS && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`
.menuButton {
  display: flex;
  flex-direction: row;
  background: #727393;
  align-items: center;
  cursor: pointer;
  gap: 10px;
  color: white;
  border-radius: 20px;
  box-shadow: 0px 3px 4px #282828;
  z-index: 10000;
  font-size: 3vmin;
  padding: 10px 20px;
}

.selectedButton {
  display: flex;
  flex-direction: row;
  background: #aaace0;
  align-items: center;
  cursor: pointer;
  gap: 10px;
  color: white;
  border-radius: 20px;
  box-shadow: 0px 3px 4px #282828;
  z-index: 10000;
  font-size: 3vmin;
  padding: 10px 20px;
}`}
                        </code>
                     </pre>

                  </div>
              )}

          </div>

          <div className={styles.contentBox}>
              <div className = {styles.contentTitle}>Inline Information</div>
              <div className = {styles.descriptionText}> Here demonstrates an icon, that when clicked provides a helpful inline annotation.</div>

              <div className={styles.inlineBox}>
                    <img src = {infoIcon} className={styles.inlineIcon} onClick={() => setInlineVisible(!inlineVisible)}></img>

                  {inlineVisible && (
                    <div className={styles.inlineInfo}>This is some inline information.</div>
                  )}
              </div>


              <button className={styles.codeButton} onClick={() => setInlineJSX(!inlineJSX)}>JSX</button>

              {inlineJSX && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`<div className={styles.inlineBox}>
                    <img src = {infoIcon} className={styles.inlineIcon} onClick={() => setInlineVisible(!inlineVisible)}></img>

                  {inlineVisible && (
                    <div className={styles.inlineInfo}>This is some inline information.</div>
                  )}
              </div>`}
                        </code>
                     </pre>

                  </div>
              )}

              <button className={styles.codeButton} onClick={() => setInlineCSS(!inlineCSS)}>CSS</button>

              {inlineCSS && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`.inlineBox{
  display: flex;
}

.inlineIcon {
  width: 30px;
  height: auto;
  cursor: pointer;
}

.inlineInfo {
  display: flex;
  font-size: 2vmin;
  background: #c4c4c4;
  color: black;
  padding: 5px 10px;
  border-radius: 10px;
  border: solid black;
}`}
                        </code>
                     </pre>

                  </div>
              )}

          </div>

          <div className={styles.contentBox}>
              <div className = {styles.contentTitle}>Feedback</div>

              <div className = {styles.descriptionText}>The placement and content of the feedback popup can change based upon what the feedback is used to indicate. Examples of such could be error-indicating feedbacks, as well as if the inclusion of icons is needed! <br/> <br/></div>

              <div className={styles.contentRow}>
              <button className={styles.goodButton} onClick={handleFeedbackPositive}>Positive Feedback</button>
              <div className={ feedbackPositive ? `${styles.feedbackBoxPos} ${styles.show}` : styles.feedbackBoxPos}>This a positive feedback!</div>
              </div>

              <button className={styles.codeButton} onClick={() => setFeedbackPosJSX(!feedbackPosJSX)}>JSX</button>

              {feedbackPosJSX && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`const handleFeedbackPositive = () => {
        setFeedbackPositive(true); // Fade in

        // Fade out after 3 seconds
        setTimeout(() => {
            setFeedbackPositive(false);
        }, 3000);
    };

<button className={styles.goodButton} onClick={handleFeedbackPositive}>Positive Feedback</button>

<div className={ feedbackPositive ? \`${styles.feedbackBoxPos} ${styles.show}\` : styles.feedbackBoxPos}>This a positive feedback!</div>`}
                        </code>
                     </pre>

                  </div>
              )}

              <button className={styles.codeButton} onClick={() => setFeedbackPosCSS(!feedbackPosCSS)}>CSS</button>

              {feedbackPosCSS && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`.feedbackBoxPos{
  background: #228f3b;
  box-shadow: 2px 3px 4px #2d2d2d;
  padding: 20px 30px;
  border: solid #28A745;
  text-align: left;
  color: white;
  font-size: 3vmin;
  border-radius: 10px;
  display: flex;
  align-items: center;
  opacity: 0;
  transition: opacity 1s ease-in-out;
  pointer-events: none;
}

.feedbackBoxPos.show{
  opacity: 1;
}`}
                        </code>
                     </pre>

                  </div>
              )}

              <div className={styles.contentRow}>
                  <button className={styles.badButton} onClick={handleFeedbackNegative}>Negative Feedback</button>
                  <div className={ feedbackNegative ? `${styles.feedbackBoxNeg} ${styles.show}` : styles.feedbackBoxNeg}>This a negative feedback!</div>
              </div>


              <button className={styles.codeButton} onClick={() => setFeedbackNegJSX(!feedbackNegJSX)}>JSX</button>

              {feedbackNegJSX && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`const handleFeedbackNegative = () => {
        setFeedbackNegative(true); // Fade in

        // Fade out after 3 seconds
        setTimeout(() => {
            setFeedbackNegative(false);
        }, 3000);
    };

<button className={styles.badButton} onClick={handleFeedbackNegative}>Negative Feedback</button>

<div className={ feedbackNegative ? \`${styles.feedbackBoxNeg} ${styles.show}\` : styles.feedbackBoxNeg}>This a negative feedback!</div>`}
                        </code>
                     </pre>

                  </div>
              )}

              <button className={styles.codeButton} onClick={() => setFeedbackNegCSS(!feedbackNegCSS)}>CSS</button>

              {feedbackNegCSS && (
                  <div className={styles.codeBox}>

                      <pre className={styles.preCode}>
                        <code className={styles.code}>
                            {`.feedbackBoxNeg{
  background: #be2d3a;
  box-shadow: 2px 3px 4px #2d2d2d;
  padding: 20px 30px;
  border: solid #DC3545;
  text-align: left;
  color: white;
  font-size: 3vmin;
  border-radius: 10px;
  display: flex;
  align-items: center;
  opacity: 0;
  transition: opacity 1s ease-in-out;
  pointer-events: none;
}

.feedbackBoxNeg.show{
  opacity: 1;
}`}
                        </code>
                     </pre>

                  </div>
              )}

          </div>

          <div className = {styles.contentBox}>
              <div className={styles.contentTitle}>Layout</div>

              <div className={styles.descriptionText}>There is no defined layout for all the pages. The basic layout for all pages is a column style, scrollable webpage. However, every page is rendered with the navigation bar, which is imported in the App.jsx file. The navigation bar allows the user to click to different pages. Since the navigation bar is fixed on the page, the content does have to shift based on the the size of the bar, which will be based on the viewport.</div>

          </div>

      </div>
      </div>
  )
};

export default StyleGuide;
