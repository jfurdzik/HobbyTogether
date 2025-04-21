import React, { useState } from 'react';
import { useSwipeable } from 'react-swipeable';
import styles from './swipeScreenProfile.module.css'; // or use inline/tailwind styles

const SwipeScreenProfile = () => {
    const [dismissed, setDismissed] = useState(false);


    const handlers = useSwipeable({
        onSwipedLeft: () => setDismissed(true),
        onSwipedRight: () => setDismissed(false),
        preventDefaultTouchmoveEvent: true,
        trackTouch: true,
    });

    return (<div>
        {dismissed && (
        <div {...handlers} className={styles.swipeScreen}>
            <h2>Swipe to Dismiss</h2>
            <p>This screen can be swiped left or right to disappear.</p>
        </div>)}
        </div>
    );
};

export default SwipeScreenProfile;
