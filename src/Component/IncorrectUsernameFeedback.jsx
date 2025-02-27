import React, { useState } from "react";

function IncorrectUsernameFeedback({isVisible, children}) {
    return (
        <>
        {isVisible && <div>{children}</div> //short circuit conditional rendering
        }
        </>
    )
}
export default IncorrectUsernameFeedback;