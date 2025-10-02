// components/ToggleMessage.tsx
import { useState } from 'react';

export default function ToggleMessage() {
    const [isVisible, setIsVisible] = useState(false);
    const toggleVisibility = () => setIsVisible(!isVisible);

    return (
        <div>
            <button onClick={toggleVisibility}>
                {isVisible ? 'Hide' : 'Show'} Message
            </button>
            {isVisible && <p>FOUNDATIONS OF ADVANCED FRONT-END DEVELOPMENT</p>}
        </div>
    );
}