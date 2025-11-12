import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css'; // Assuming you will create a CSS file for styling

const Sidebar = () => {
    return (
        <div className="sidebar">
            <h2>Electrolux Lab Dashboard</h2>
            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/results">Results</Link>
                </li>
                <li>
                    <Link to="/auth/login">Login</Link>
                </li>
                <li>
                    <Link to="/auth/register">Register</Link>
                </li>
            </ul>
        </div>
    );
};

export default Sidebar;