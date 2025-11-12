import React, { useEffect, useState } from 'react';
import ResultsTable from '../components/ResultsTable';
import { fetchResults } from '../services/api';

const Results: React.FC = () => {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getResults = async () => {
            try {
                const data = await fetchResults();
                setResults(data);
            } catch (err) {
                setError('Failed to fetch results');
            } finally {
                setLoading(false);
            }
        };

        getResults();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h1>Laboratory Results</h1>
            <ResultsTable results={results} />
        </div>
    );
};

export default Results;