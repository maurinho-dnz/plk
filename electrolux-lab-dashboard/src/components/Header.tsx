import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="logo">
                <img
                    src="/assets/electrolux-logo.svg"
                    alt="Electrolux logo"
                    className="header-logo"
                    aria-hidden={false}
                />
                <h1 className="sr-only">Electrolux Lab Dashboard</h1>
            </div>
            <nav className="navigation">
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
            </nav>
        </header>
    );
};

export default Header;