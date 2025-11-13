import React from 'react';
import LabResultCard from '../../components/LabResultCard';
import { useResults } from '../../hooks/useResults';
import './Results.css';

const Results: React.FC = () => {
    const { results, loading, error } = useResults();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error loading results: {error.message}</div>;
    }

    return (
        <div className="results-container">
            <h1>Laboratory Results</h1>
            <div className="results-list">
                {results.map(result => (
                    <LabResultCard key={result.id} result={result} />
                ))}
            </div>
        </div>
    );
};

export default Results;