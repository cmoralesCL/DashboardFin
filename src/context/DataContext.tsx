import React, { createContext, useContext, useEffect, useState } from 'react';
import Papa from 'papaparse';
import type { FinancialRecord } from '../types/FinancialData';

interface DataContextType {
    data: FinancialRecord[];
    loading: boolean;
    error: string | null;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [data, setData] = useState<FinancialRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/data.csv');
                const reader = response.body?.getReader();
                const decoder = new TextDecoder('utf-8');
                let csvData = '';

                if (!reader) {
                    throw new Error('Failed to read file');
                }

                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    csvData += decoder.decode(value, { stream: true });
                }

                Papa.parse<FinancialRecord>(csvData, {
                    header: true,
                    dynamicTyping: true,
                    skipEmptyLines: true,
                    complete: (results) => {
                        if (results.errors.length > 0) {
                            console.error('CSV Parsing errors:', results.errors);
                            setError('Error parsing CSV data. Check console for details.');
                        } else {
                            // Filter out any potentially malformed rows if necessary
                            // The dynamicTyping option converts numbers automatically
                            setData(results.data as FinancialRecord[]);
                        }
                        setLoading(false);
                    },
                    error: (err: Error) => { // Explicitly typing 'err' as Error
                        setError(err.message);
                        setLoading(false);
                    }
                });
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error occurred');
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <DataContext.Provider value={{ data, loading, error }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
