import React from 'react';

interface MetricCardProps {
    label: string;
    value: string;
    subValue?: string;
    trend?: 'up' | 'down' | 'neutral';
    color?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({ label, value, subValue, trend, color = 'text-bloomberg-orange' }) => {
    return (
        <div className="bg-bloomberg-gray border border-bloomberg-border p-4 flex flex-col justify-between h-auto min-h-[100px] hover:border-bloomberg-orange transition-colors duration-200">
            <div className="text-bloomberg-text text-xs font-bold uppercase tracking-wider mb-2 opacity-80">{label}</div>
            <div className={`text-2xl font-mono font-bold ${color}`}>{value}</div>
            {subValue && (
                <div className="text-xs text-bloomberg-text mt-2 flex items-center gap-1">
                    {trend === 'up' && <span className="text-bloomberg-green">▲</span>}
                    {trend === 'down' && <span className="text-bloomberg-red">▼</span>}
                    <span className="opacity-70">{subValue}</span>
                </div>
            )}
        </div>
    );
};
