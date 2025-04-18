import React, { useState, useRef, useEffect } from 'react';
import "./dropdown.css";

function DropdownButton({onSelect, defaultText = "Select an option" }) {
    const dropdownRef = useRef(null); //persist vals btwn renders
    const [isPrivate, setIsPrivate] = useState(false);

    const handleToggle = () => {
        const newValue = !isPrivate;
        setIsPrivate(newValue);
        onSelect(newValue ? "Private" : "Public") //send selected val to parent
      };

    const currentLabel = isPrivate ? "Private (Friends Only)" : "Public (Everyone)";

    return (
        <div className="dropdown" ref={dropdownRef}>
          Post settings: <br/>
          <label className="switch">
            <input
                type="checkbox"
                checked={isPrivate}
                onChange={handleToggle}
            />
            <span className="slider round"></span>
            </label>
            <div style={{ marginTop: '0.5rem' }}>
                {currentLabel}
            </div>
        </div>
)} export default DropdownButton;