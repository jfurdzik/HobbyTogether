import React, { useEffect, useState } from "react";

function DeleteButton({children, onClick}) {
  

  //hover state for changing button color when mouse over
  const [isHovering, setIsHovering] = useState(false);

  return (
    <>
        <button className="delete-confirm" onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)} style={{ backgroundColor: isHovering ? "brown" : "crimson" }} onClick={onClick}>
        {children}
        </button>
    </>
  );
}
export default DeleteButton;