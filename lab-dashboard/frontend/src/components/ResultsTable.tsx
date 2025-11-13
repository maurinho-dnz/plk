import React from 'react';

interface Result {
    id: number;
    testName: string;
    date: string;
    result: string;
}

interface ResultsTableProps {
    results: Result[];
}

const ResultsTable: React.FC<ResultsTableProps> = ({ results }) => {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Test Name</th>
                    <th>Date</th>
                    <th>Result</th>
                </tr>
            </thead>
            <tbody>
                {results.map(result => (
                    <tr key={result.id}>
                        <td>{result.id}</td>
                        <td>{result.testName}</td>
                        <td>{result.date}</td>
                        <td>{result.result}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default ResultsTable;