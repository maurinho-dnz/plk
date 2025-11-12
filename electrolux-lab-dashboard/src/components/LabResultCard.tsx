import React from 'react';
import './LabResultCard.css'; // Assuming you have a CSS file for styling

interface LabResultCardProps {
    testName: string;
    result: string;
    date: string;
    status: 'Pending' | 'Completed' | 'Failed';
}

const LabResultCard: React.FC<LabResultCardProps> = ({ testName, result, date, status }) => {
    return (
        <div className={`lab-result-card ${status.toLowerCase()}`}>
            <h3>{testName}</h3>
            <p>Result: {result}</p>
            <p>Date: {date}</p>
            <p>Status: {status}</p>
        </div>
    );
};

export default LabResultCard;