import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './tutorial.module.css';

const TutorialPopup = ({ onClose, tutorialType, onBackToMenu, isHelpPage = false }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const navigate = useNavigate();
  
  // Define the tutorial steps based on tutorial type
  const getTutorialSteps = () => {
    if (tutorialType === 'friends') {
      return [
        {
          title: 'Friends on Alt+F4',
          description: 'Accessing the Friends page, and adding friends with known usernames.',
          videoSrc: '/videos/friends-intro.mp4',
        },
        {
          title: 'Accepting Friend Requests',
          description: 'Accept or deny pending freind requests. All added friend will display "active" by their username.',
          videoSrc: '/videos/friends-requests.mp4',
        },
        {
            title: 'Sending Messages',
            description: 'Message friends and users with pending requests.',
            videoSrc: '/videos/friends-message.mp4',
        },
        {
          title: 'Unfriending and Blocking',
          description: 'Remove current friends from your list, or block any user you wish!',
          videoSrc: '/videos/friends-block.mp4',
        },
        {
          title: 'All Set!',
          description: 'You now know how to add and manage friends on Alt+F4!',
          videoSrc: '/videos/friends-complete.mp4',
        }
      ];
    } else if (tutorialType === 'communities') {
      return [
        {
          title: 'Communities on Alt+F4',
          description: 'Accessing the Community page, and finding all available communities to join.',
          videoSrc: '/videos/communities-intro.mp4',
        },
        {
          title: 'Adding Communities',
          description: 'Add available communities through the multiple select page, or indiviually by following them on their respective pages.',
          videoSrc: '/videos/communities-adding.mp4',
        },
        {
          title: 'Creating Communities',
          description: 'Create and edit your own communities for others to post on and engage with.',
          videoSrc: '/videos/communities-create.mp4',
        },
        {
          title: 'Interacting with Communities',
          description: 'Post, comment, and interact with community members.',
          videoSrc: '/videos/communities-engage.mp4',
        },
        {
          title: 'All Set!',
          description: 'You now know how to use communities on Alt+F4!',
          
        }
      ];
    } else {
      // Default tutorial if type is not specified
      return [
        {
          title: 'Welcome to Alt+F4!',
          description: 'Let us show you how to get started with the platform.',
          videoSrc: '/videos/tutorial-intro.mp4',
        },
        {
          title: 'Getting Started',
          description: 'Learn the basics of navigating Alt+F4.',
          videoSrc: '/videos/tutorial-basics.mp4',
        },
        {
          title: 'All Set!',
          description: 'You\'re all ready to go. Enjoy using Alt+F4!',
          videoSrc: '/videos/tutorial-complete.mp4',
        }
      ];
    }
  };

  const tutorialSteps = getTutorialSteps();

  // Handle next button click
  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Tutorial complete
      if (isHelpPage) {
        // Just go back to tutorial menu if we're in help page
        onBackToMenu();
      } else {
        // Navigate to explore if we're in post-registration flow
        onClose();
        navigate('/explore');
      }
    }
  };

  // Handle previous button click
  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      // Go back to the tutorial menu
      onBackToMenu();
    }
  };

  // Handle skip tutorial
  const handleSkip = () => {
    if (isHelpPage) {
      // Just go back to tutorial menu if we're in help page
      onBackToMenu();
    } else {
      // Navigate to explore if we're in post-registration flow
      onClose();
      navigate('/explore');
    }
  };

  return (
    <div className={isHelpPage ? styles.helpPageContent : styles.tutorialOverlay}>
      <div className={styles.tutorialContainer}>
        <div className={styles.tutorialHeader}>
          <h2>{tutorialSteps[currentStep].title}</h2>
          <button className={styles.closeButton} onClick={handleSkip}>×</button>
        </div>
        
        <div className={styles.tutorialContent}>
          <p>{tutorialSteps[currentStep].description}</p>
          {currentStep < tutorialSteps.length - 1 && (
            <div className={styles.videoContainer}>
                <video 
                className={styles.tutorialVideo}
                src={tutorialSteps[currentStep].videoSrc}
                autoPlay
                loop
                muted
                playsInline
                />
            </div>
            )}
            {currentStep === tutorialSteps.length - 1 && (
          <div className={styles.completionContainer}>
            <div className={styles.completionIcon}>✅</div>
            <p className={styles.completionMessage}>
              You've completed this tutorial! Feel free to explore the app and try out what you've learned.
            </p>
          </div>
            )}
        </div>
          
        <div className={styles.tutorialFooter}>
          <div className={styles.progressIndicator}>
            {tutorialSteps.map((_, index) => (
              <div 
                key={index} 
                className={`${styles.progressDot} ${index === currentStep ? styles.activeDot : ''}`} 
              />
            ))}
          </div>
          
          <div className={styles.buttonContainer}>
            <button className={styles.navButton} onClick={handlePrevious}>
              {currentStep === 0 ? 'Back to Menu' : 'Previous'}
            </button>
            <button className={styles.skipButton} onClick={handleSkip}>
              {isHelpPage ? 'Exit to Menu' : 'Skip Tutorial'}
            </button>
            <button className={styles.nextButton} onClick={handleNext}>
              {currentStep < tutorialSteps.length - 1 ? 'Next' : 'Finish'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorialPopup;