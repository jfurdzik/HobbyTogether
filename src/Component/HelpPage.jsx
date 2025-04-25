import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './tutorial.module.css';
import TutorialMenu from './TutorialMenu';
import TutorialPopup from './TutorialPopup';

const HelpPage = () => {
  const [showTutorialMenu, setShowTutorialMenu] = useState(true);
  const [showTutorial, setShowTutorial] = useState(false);
  const [selectedTutorial, setSelectedTutorial] = useState(null);
  const navigate = useNavigate();

  const handleSelectTutorial = (tutorialId) => {
    setSelectedTutorial(tutorialId);
    setShowTutorialMenu(false);
    setShowTutorial(true);
  };

  const handleBackToMenu = () => {
    setShowTutorial(false);
    setSelectedTutorial(null);
    setShowTutorialMenu(true);
  };

  const handleCloseTutorial = () => {
    setShowTutorial(false);
    setShowTutorialMenu(true);
    setSelectedTutorial(null);
  };

  const handleExit = () => {
    navigate(-1); // Navigate back to previous page
  };

  return (
    <div className={styles.helpPageContainer}>
      {showTutorialMenu && (
        <TutorialMenu 
          onSelectTutorial={handleSelectTutorial}
          onClose={handleExit}
          isHelpPage={true}
        />
      )}

      {showTutorial && (
        <TutorialPopup 
          onClose={handleCloseTutorial} 
          tutorialType={selectedTutorial}
          onBackToMenu={handleBackToMenu}
          isHelpPage={true}
        />
      )}
    </div>
  );
};

export default HelpPage;