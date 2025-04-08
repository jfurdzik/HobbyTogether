import React from 'react';
import styles from './tutorial.module.css';

const TutorialPrompt = ({ onStartTutorial, onSkipTutorial }) => {
  return (
    <div className={styles.tutorialOverlay}>
      <div className={styles.promptContainer}>
        <div className={styles.promptHeader}>
          <h2>Welcome to Alt+F4!</h2>
        </div>
        
        <div className={styles.promptContent}>
          <p>Would you like to take a quick tutorial to learn how to add friends and hobbies?</p>
        </div>
        
        <div className={styles.promptButtons}>
          <button 
            className={styles.skipButton} 
            onClick={onSkipTutorial}
          >
            Skip for Now
          </button>
          <button 
            className={styles.startButton} 
            onClick={onStartTutorial}
          >
            Start Tutorial
          </button>
        </div>
      </div>
    </div>
  );
};

export default TutorialPrompt;