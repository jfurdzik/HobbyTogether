import React, { useState, useRef, useEffect } from 'react';

function DropdownButton({ options, onSelect, defaultText = "Select an option" }) {
    const [isOpen, setIsOpen] = useState(false); //is the dropdown open
    const [selectedOption, setSelectedOption] = useState(null); //which option selected
    const dropdownRef = useRef(null); //persist vals btwn renders

    const toggleDropdown = () => {
        setIsOpen(!isOpen); //switch to closed if open and vv
    };

    const handleOptionClick = (option) => {
        setSelectedOption(option); //set the option chosen
        onSelect(option); //how parent component gets notified of what user picked (prop)
        setIsOpen(false); //close the dropdown
    };

    const handleClickOutside = (event) => {
        //if the user clicked anywhere that’s NOT inside the dropdown, close it
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          setIsOpen(false);
        }
    };

    useEffect(() => {
        //adds event listener to whole document that listens for mouse clicks
        //enables outside close to click behavior
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
          document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className="dropdown" ref={dropdownRef}>
          <button onClick={toggleDropdown}>
            {/* show the current selection, or the placeholder if nothing’s picked yet */}
            {selectedOption ? selectedOption : defaultText}
          </button>
          {isOpen && (
            <ul>
              {options.map((option, index) => (
                <button key={index} onClick={() => handleOptionClick(option)}>
                  {option}
                </button>
              ))}
            </ul>
          )}
        </div>
)} export default DropdownButton;