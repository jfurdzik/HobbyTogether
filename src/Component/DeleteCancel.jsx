import React, { useEffect, useState } from "react";
import guidestyles from "./styleguide.module.css"
import "../delete.css";

function DeleteCancel({children, onClick}) {
  

  //hover state for changing button color when mouse over
  const [isHovering, setIsHovering] = useState(false);

  return (
    <>
        <button className="delete-cancel" onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)} style={{ backgroundColor: isHovering ? "Gray" : "LightGray" }} onClick={onClick}>
        {children}
        </button>
    </>
  );
}
export default DeleteCancel;