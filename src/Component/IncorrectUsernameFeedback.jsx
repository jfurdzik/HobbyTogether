import React, { useState } from "react";
import guidestyles from "./styleguide.module.css";


function IncorrectUsernameFeedback({isVisible, children}) {
    return (
        <>
        {isVisible && <div>{children}</div> //short circuit conditional rendering
        }
        </>
    )
}
export default IncorrectUsernameFeedback;