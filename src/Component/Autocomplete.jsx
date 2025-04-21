import React, { useState } from "react";
import PropTypes from "prop-types";
import guidestyles from "./styleguide.module.css";

const Autocomplete = ({
  suggestions,
  selectAutocomplete,
  currentUserId,
  existingFriendIds = [] // ✅ default to empty array
}) => {
  const [activeSuggestion, setActiveSuggestion] = useState(0);
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [userInput, setUserInput] = useState("");

  const onChange = (e) => {
    const userInput = e.currentTarget.value;
    let filtered = suggestions;

    if (suggestions) {
      filtered = suggestions.filter((suggestion) =>
        suggestion.attributes.username
          .toLowerCase()
          .includes(userInput.toLowerCase())
      );
    }

    setActiveSuggestion(0);
    setFilteredSuggestions(filtered);
    setShowSuggestions(true);
    setUserInput(userInput);
  };

  const handleSelect = (selected) => {
    if (!selected) return;

    if (selected.id === currentUserId) {
      alert("❌ You can't add yourself.");
      return;
    }

    if (Array.isArray(existingFriendIds) && existingFriendIds.includes(selected.id)) {
      alert("⚠️ You already sent a friend request or you're already friends.");
      return;
    }

    setUserInput(selected.attributes.username);
    setActiveSuggestion(0);
    setFilteredSuggestions([]);
    setShowSuggestions(false);
    selectAutocomplete(selected.id);
    console.log("Friend selected is " + selected.id);
  };

  const onClick = (e) => {
    const selected = filteredSuggestions.find(
      (s) => String(s.id) === e.currentTarget.id
    );
    handleSelect(selected);
  };

  const onKeyDown = (e) => {
    if (e.keyCode === 13) {
      e.preventDefault();
      const selected = filteredSuggestions[activeSuggestion];
      handleSelect(selected);
    } else if (e.keyCode === 38) {
      if (activeSuggestion === 0) return;
      setActiveSuggestion(activeSuggestion - 1);
    } else if (e.keyCode === 40) {
      if (activeSuggestion + 1 === filteredSuggestions.length) return;
      setActiveSuggestion(activeSuggestion + 1);
    }
  };

  let suggestionsListComponent = null;

  if (showSuggestions && userInput) {
    if (filteredSuggestions.length) {
      suggestionsListComponent = (
        <div className="autocomplete">
          <ul className="suggestions">
            {filteredSuggestions.map((suggestion, index) => {
              let className =
                index === activeSuggestion ? "suggestion-active" : "";
              return (
                <li
                  className={className}
                  key={suggestion.id}
                  id={suggestion.id}
                  onClick={onClick}
                >
                  {suggestion.attributes.username}
                </li>
              );
            })}
          </ul>
        </div>
      );
    } else {
      suggestionsListComponent = (
        <div className="autocomplete">
          <em>No suggestions, you're on your own!</em>
        </div>
      );
    }
  } else {
    suggestionsListComponent = <div className="autocomplete" />;
  }

  return (
    <>
      <input
        type="text"
        onChange={onChange}
        onKeyDown={onKeyDown}
        value={userInput}
      />
      <br />
      {suggestionsListComponent}
    </>
  );
};

Autocomplete.propTypes = {
  suggestions: PropTypes.instanceOf(Array),
  selectAutocomplete: PropTypes.func.isRequired,
  currentUserId: PropTypes.string.isRequired,
  existingFriendIds: PropTypes.arrayOf(PropTypes.string)
};

Autocomplete.defaultProps = {
  suggestions: [],
  existingFriendIds: [] // ✅ safe default
};

export default Autocomplete;
