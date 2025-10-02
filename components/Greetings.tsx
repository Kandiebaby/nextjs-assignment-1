// components/Greetings.tsx
import { useState } from 'react';

export default function Greetings() {
    const [name, setName] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert(`Hello, ${name || 'Guest'}!`);
    }
    return (
        <div>
            <h3>Greeting Form</h3>
            <form onSubmit={handleSubmit}>  
            <input
                type="text"
                placeholder="Enter your name"   
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <button type="submit">Greet Me</button>
            </form>
            <p>Hello, {name || 'Guest'}!</p>
        </div>
    );
}