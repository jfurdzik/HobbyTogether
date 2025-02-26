import React, { useEffect, useState } from "react";

function DeleteConfirm({children, onClick}) {
  

  //hover state for changing button color when mouse over
  const [isHovering, setIsHovering] = useState(false);

    // FORM HANDLING SHOULD BE HANDLED IN PARENT NOT BUTTON

//   const handleSubmit = (e) => {
//     e.preventDefault(); //prevent default HTML form submission
//     console.log("form submitted:", formData);
//     //send data to api here IF THE USERNAME MATCHES
//     //if username doesnt match then show feedback and show the modal again
//   }

  return (
    <>
        <button className="delete-confirm" onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)} style={{ backgroundColor: isHovering ? "brown" : "crimson" }} onClick={onClick}>
        {children}
        </button>
    </>
  );
}
export default DeleteConfirm;