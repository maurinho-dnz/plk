import React from 'react';
import './Home.css'; // Assuming you have a CSS file for styling

const Home: React.FC = () => {
    return (
        <div className="home-container">
            <h1>Welcome to the Electrolux Laboratory Dashboard</h1>
            <p>Your one-stop solution for managing laboratory results and data.</p>
            {/* Additional dashboard content can be added here */}
        </div>
    );
};

export default Home;