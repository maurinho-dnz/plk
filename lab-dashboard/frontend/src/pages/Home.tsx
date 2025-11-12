import React from 'react';
import './Home.css'; // Assuming you have a CSS file for styling

const Home: React.FC = () => {
    return (
        <div className="home-container">
            <h1>Welcome to the Laboratory Dashboard</h1>
            <p>Your one-stop solution for managing laboratory results and data.</p>
            <div className="features">
                <h2>Features</h2>
                <ul>
                    <li>View laboratory results</li>
                    <li>Track patient data</li>
                    <li>Manage user authentication</li>
                </ul>
            </div>
        </div>
    );
};

export default Home;