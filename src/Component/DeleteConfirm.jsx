import React, { useEffect, useState } from "react";
import guidestyles from "./styleguide.module.css";
import "../delete.css";

function DeleteConfirm({children, onClick}) {
  

  //hover state for changing button color when mouse over
  const [isHovering, setIsHovering] = useState(false);

    // FORM HANDLING SHOULD BE HANDLED IN PARENT NOT BUTTON

  return (
    <>
        <button className="delete-confirm" onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)} style={{ backgroundColor: isHovering ? "brown" : "crimson" }} onClick={() => {
          console.log("DeleteConfirm button clicked!"); // Debugging line
          onClick(); // Trigger the onClick prop function passed from the parent
        }}>
        {children}
        </button>
    </>
  );
}
export default DeleteConfirm;