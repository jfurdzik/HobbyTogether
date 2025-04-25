import React from 'react';
import styles from './tutorial.module.css';

const TutorialMenu = ({ onSelectTutorial, onClose, isHelpPage = false }) => {
  const tutorials = [
    {
      id: 'communities',
      title: 'How to Add & Use Communities',
      description: 'Learn how to find, join, and engage with communities that match your interests.',
      icon: '👥'
    },
    {
      id: 'friends',
      title: 'How to Add & Interact With Friends',
      description: 'Connect with friends and build your social network on Alt+F4.',
      icon: '👋'
    }
  ];

  return (
    <div className={isHelpPage ? styles.helpPageContent : styles.tutorialOverlay} style={{ 
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100%'
    }}>
      <div className={styles.tutorialContainer}
      >
        <div className={styles.tutorialHeader}>
          <h2>{isHelpPage ? 'Help & Tutorials' : 'Tutorial Guide'}</h2>
          <button className={styles.closeButton} onClick={onClose}>×</button>
        </div>
        
        <div className={styles.tutorialContent}>
          <p className={styles.menuIntro}>
            {isHelpPage 
              ? 'Select a tutorial to learn more about using Alt+F4:' 
              : 'Select a tutorial to get started:'}
          </p>
          
          <div className={styles.tutorialMenuGrid}>
            {tutorials.map(tutorial => (
              <div 
                key={tutorial.id}
                className={styles.tutorialMenuItem}
                onClick={() => onSelectTutorial(tutorial.id)}
              >
                <div className={styles.tutorialMenuIcon}>{tutorial.icon}</div>
                <h3>{tutorial.title}</h3>
                <p>{tutorial.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className={styles.tutorialFooter}>
          <div className={styles.buttonContainer}>
            <button className={styles.skipButton} onClick={onClose}>
              {isHelpPage ? 'Exit' : 'Skip Tutorial'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorialMenu;
