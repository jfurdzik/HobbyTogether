import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './tutorial.module.css';
import TutorialMenu from './TutorialMenu';
import TutorialPopup from './TutorialPopup';

const HelpPage = () => {
  const [showTutorialMenu, setShowTutorialMenu] = useState(true);
  const [showTutorial, setShowTutorial] = useState(false);
  const [selectedTutorial, setSelectedTutorial] = useState(null);
  const navigate = useNavigate();

  // Add effect to set body styles when component mounts
  useEffect(() => {
    // Save original styles
    const originalOverflow = document.body.style.overflow;
    const originalHeight = document.body.style.height;
    const originalWidth = document.body.style.width;
    const originalMargin = document.body.style.margin;
    const originalPadding = document.body.style.padding;
    
    // Apply fullscreen styles
    document.body.style.overflow = 'hidden';
    document.body.style.height = '100vh';
    document.body.style.width = '100vw';
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    
    // Clean up when component unmounts
    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.height = originalHeight;
      document.body.style.width = originalWidth;
      document.body.style.margin = originalMargin;
      document.body.style.padding = originalPadding;
    };
  }, []);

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
    <div className={styles.helpPage}>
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
    </div>
  );
};

export default HelpPage;