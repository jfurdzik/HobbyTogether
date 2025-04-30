import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './tutorial.module.css';

const TutorialPopup = ({ onClose, tutorialType, onBackToMenu, isHelpPage = false }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const [videoUrls, setVideoUrls] = useState({
        'friends-intro': null,
        'friends-requests': null,
        'friends-message': null,
        'friends-block': null,
        'communities-intro': null,
        'communities-adding': null,
        'communities-create': null,
        'communities-engage': null
    });
  
    // On component mount, fetch video URLs from the database
    useEffect(() => {
        const fetchVideoUrls = async () => {
            setLoading(true);
            try {
                const token = sessionStorage.getItem("token");
                const apiUrl = "https://webdev.cse.buffalo.edu/hci/api/api/altf4/file-uploads";
                
                const headers = token ? 
                    {"Content-Type": "application/json", "Authorization": "Bearer " + token} : 
                    {"Content-Type": "application/json"};
                
                const response = await fetch(apiUrl, {
                    method: "GET",
                    headers: headers
                });
                
                if (response.ok) {
                    const data = await response.json();
                    const allUploads = Array.isArray(data[0]) ? data[0] : data;
                    
                    // Find all tutorial video uploads
                    const tutorialVideos = allUploads.filter(upload => 
                        upload.attributes?.type === "tutorial_video"
                    );
                    
                    console.log("Found tutorial videos:", tutorialVideos.length);
                    
                    // Create URLs object
                    const urls = {...videoUrls};
                    
                    tutorialVideos.forEach(upload => {
                        if (upload.attributes?.videoId) {
                            // Use the file path to create a full URL
                            const videoPath = upload.path;
                            // Create full URL to the video file
                            urls[upload.attributes.videoId] = `https://webdev.cse.buffalo.edu${videoPath}`;
                            console.log(`Loaded video ${upload.attributes.videoId}: ${urls[upload.attributes.videoId]}`);
                        }
                    });
                    
                    setVideoUrls(urls);
                } else {
                    console.error('Failed to fetch uploads:', response.status);
                    throw new Error(`Failed to fetch video uploads: ${response.status}`);
                }
            } catch (error) {
                console.error('Error fetching uploads:', error);
            } finally {
                setLoading(false);
            }
        };
        
        fetchVideoUrls();
    }, []);
  
    // Define the tutorial steps based on tutorial type
    const getTutorialSteps = () => {
        if (tutorialType === 'friends') {
            return [
                {
                    title: 'Friends on Alt+F4',
                    description: 'Accessing the Friends page, and adding friends with known usernames.',
                    videoId: 'friends-intro',
                },
                {
                    title: 'Accepting Friend Requests',
                    description: 'Accept or deny pending freind requests. All added friend will display "active" by their username.',
                    videoId: 'friends-requests',
                },
                {
                    title: 'Sending Messages',
                    description: 'Message friends and users with pending requests.',
                    videoId: 'friends-message',
                },
                {
                    title: 'Unfriending and Blocking',
                    description: 'Remove current friends from your list, or block any user you wish!',
                    videoId: 'friends-block',
                },
                {
                    title: 'All Set!',
                    description: 'You now know how to add and manage friends on Alt+F4!',
                    videoId: null, // No video for completion screen
                }
            ];
        } else if (tutorialType === 'communities') {
            return [
                {
                    title: 'Communities on Alt+F4',
                    description: 'Accessing the Community page, and finding all available communities to join.',
                    videoId: 'communities-intro',
                },
                {
                    title: 'Adding Communities',
                    description: 'Add available communities through the multiple select page, or indiviually by following them on their respective pages.',
                    videoId: 'communities-adding',
                },
                {
                    title: 'Creating Communities',
                    description: 'Create and edit your own communities for others to post on and engage with.',
                    videoId: 'communities-create',
                },
                {
                    title: 'Interacting with Communities',
                    description: 'Post, comment, and interact with community members.',
                    videoId: 'communities-engage',
                },
                {
                    title: 'All Set!',
                    description: 'You now know how to use communities on Alt+F4!',
                    videoId: null, // No video for completion screen
                }
            ];
        } else {
            return [
                {
                    title: 'Welcome to Alt+F4!',
                    description: 'Let us show you how to get started with the platform.',
                    videoId: 'friends-intro', // Reuse an existing video as default
                },
                {
                    title: 'Getting Started',
                    description: 'Learn the basics of navigating Alt+F4.',
                    videoId: 'communities-intro', // Reuse an existing video as default
                },
                {
                    title: 'All Set!',
                    description: 'You\'re all ready to go. Enjoy using Alt+F4!',
                    videoId: null, // No video for completion screen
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

    // If we're still loading video URLs, show a loading indicator
    if (loading) {
        return (
            <div className={isHelpPage ? styles.helpPageContent : styles.tutorialOverlay}>
                <div className={styles.tutorialContainer}>
                    <div className={styles.tutorialHeader}>
                        <h2>Loading Tutorial...</h2>
                        <button className={styles.closeButton} onClick={handleSkip}>×</button>
                    </div>
                    <div className={styles.tutorialContent}>
                        <div className={styles.loadingSpinner}></div>
                    </div>
                </div>
            </div>
        );
    }

    // Check if we're missing any required videos
    const currentVideo = currentStep < tutorialSteps.length - 1 ? tutorialSteps[currentStep].videoId : null;
    const missingVideo = currentVideo && !videoUrls[currentVideo];
    
    if (missingVideo) {
        return (
            <div className={isHelpPage ? styles.helpPageContent : styles.tutorialOverlay}>
                <div className={styles.tutorialContainer}>
                    <div className={styles.tutorialHeader}>
                        <h2>{tutorialSteps[currentStep].title}</h2>
                        <button className={styles.closeButton} onClick={handleSkip}>×</button>
                    </div>
                    <div className={styles.tutorialContent}>
                        <p>{tutorialSteps[currentStep].description}</p>
                        <div className={styles.errorContainer}>
                            <p className={styles.errorMessage}>
                                Video not available. Please try again later.
                            </p>
                        </div>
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
    }

    return (
        <div className={isHelpPage ? styles.helpPageContent : styles.tutorialOverlay}>
            <div className={styles.tutorialContainer}>
                <div className={styles.tutorialHeader}>
                    <h2>{tutorialSteps[currentStep].title}</h2>
                    <button className={styles.closeButton} onClick={handleSkip}>×</button>
                </div>
                
                <div className={styles.tutorialContent}>
                    <p>{tutorialSteps[currentStep].description}</p>
                    
                    {/* Show video if it's not the last step and we have a video URL */}
                    {currentStep < tutorialSteps.length - 1 && tutorialSteps[currentStep].videoId && videoUrls[tutorialSteps[currentStep].videoId] && (
                        <div className={styles.videoContainer}>
                            <video 
                                className={styles.tutorialVideo}
                                src={videoUrls[tutorialSteps[currentStep].videoId]}
                                autoPlay
                                loop
                                muted
                                playsInline
                            />
                        </div>
                    )}
                    
                    {/* Show completion icon on the last step */}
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