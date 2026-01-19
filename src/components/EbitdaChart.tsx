import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ChartProps {
    data: { region: string; ebitda: number; revenue: number }[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-bloomberg-black border border-bloomberg-orange p-2 text-sm shadow-xl">
                <p className="font-bold text-bloomberg-orange mb-1 uppercase">{label}</p>
                <p className="text-white">EBITDA: <span className="font-mono text-bloomberg-green">${new Intl.NumberFormat('en-US').format(payload[0].value)}</span></p>
                <p className="text-gray-400 text-xs mt-1">
                    Revenue: ${new Intl.NumberFormat('en-US').format(payload[0].payload.revenue)}
                </p>
            </div>
        );
    }
    return null;
};

export const EbitdaChart: React.FC<ChartProps> = ({ data }) => {
    return (
        <div className="h-[400px] w-full bg-bloomberg-gray border border-bloomberg-border p-4">
            <h3 className="text-bloomberg-orange font-bold uppercase mb-4 text-sm tracking-wider flex justify-between">
                <span>EBITDA By Region</span>
                <span className="text-xs text-bloomberg-text opacity-50">USD Currency</span>
            </h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" vertical={false} />
                    <XAxis
                        dataKey="region"
                        stroke="#999"
                        tick={{ fill: '#e0e0e0', fontSize: 12 }}
                        axisLine={{ stroke: '#FF9900' }}
                        tickLine={false}
                    />
                    <YAxis
                        stroke="#999"
                        tick={{ fill: '#e0e0e0', fontSize: 12 }}
                        tickFormatter={(value) => `$${value / 1000000}M`}
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip cursor={{ fill: '#ffffff10' }} content={<CustomTooltip />} />
                    <Bar dataKey="ebitda" fill="#FF9900">
                        {data.map((_entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#FF9900' : '#CC7A00'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};
