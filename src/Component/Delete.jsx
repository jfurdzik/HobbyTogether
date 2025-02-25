import React, { useEffect, useState } from "react";

function DeleteButton() {
  const [isHovering, setIsHovering] = useState(false);
  const handleClickDelete = () => window.confirm("Are you sure you want to delete?\nThis action cannot be undone!!");
  //const handleClickDelete = () => ;
  return (
    <button id="delete-button" onMouseEnter={() => setIsHovering(true)}
    onMouseLeave={() => setIsHovering(false)} style={{ backgroundColor: isHovering ? "brown" : "crimson" }} onClick={handleClickDelete}>
      DELETE PROFILE
    </button>
  );
}
export default DeleteButton;