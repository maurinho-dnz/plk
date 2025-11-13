import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="footer-inner container">
                <div className="footer-brand">
                    <img src="/assets/electrolux-logo.svg" alt="Electrolux logo" className="footer-logo" />
                </div>
                <div className="footer-copy">
                    <p>&copy; {new Date().getFullYear()} Electrolux Laboratory Dashboard. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;