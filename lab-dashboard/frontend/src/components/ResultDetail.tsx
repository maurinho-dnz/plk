import React from 'react';

interface ResultDetailProps {
    result: {
        id: string;
        testName: string;
        date: string;
        value: string;
        unit: string;
        referenceRange: string;
        notes?: string;
    };
}

const ResultDetail: React.FC<ResultDetailProps> = ({ result }) => {
    return (
        <div className="result-detail">
            <h2>Result Details</h2>
            <p><strong>Test Name:</strong> {result.testName}</p>
            <p><strong>Date:</strong> {result.date}</p>
            <p><strong>Value:</strong> {result.value} {result.unit}</p>
            <p><strong>Reference Range:</strong> {result.referenceRange}</p>
            {result.notes && <p><strong>Notes:</strong> {result.notes}</p>}
        </div>
    );
};

export default ResultDetail;