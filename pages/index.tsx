
import Header from  '../components/Header'; 
import Greetings from '../components/Greetings';

export default function Home() {
    return (
        <div>
            <Header />
            <main>
                <h1>Welcome to the Home Page</h1>
                <p>This is the main content of the home page.</p>
                <Greetings name="User" />
            </main>
        </div>
    );
}

