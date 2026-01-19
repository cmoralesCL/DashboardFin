import React, { useMemo } from 'react';
import { useData } from './context/DataContext';
import { TerminalHeader } from './components/TerminalHeader';
import { MetricCard } from './components/MetricCard';
import { EbitdaChart } from './components/EbitdaChart';
import { aggregateByRegion, calculateTotals } from './utils/aggregators';
import { Loader2, AlertTriangle } from 'lucide-react';

export const Dashboard: React.FC = () => {
    const { data, loading, error } = useData();

    const aggregatedData = useMemo(() => aggregateByRegion(data), [data]);
    const totals = useMemo(() => calculateTotals(data), [data]);

    const formatCurrency = (val: number) =>
        new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

    const formatCompact = (val: number) =>
        new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(val);

    const margin = totals.processedRevenue ? (totals.processedEbitda / totals.processedRevenue) * 100 : 0;

    if (loading) {
        return (
            <div className="min-h-screen bg-bloomberg-black flex flex-col items-center justify-center text-bloomberg-orange gap-4">
                <Loader2 className="animate-spin" size={48} />
                <div className="font-mono animate-pulse">ESTABLISHING CONNECTION...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-bloomberg-black flex flex-col items-center justify-center text-bloomberg-red gap-4 border-4 border-bloomberg-red m-4">
                <AlertTriangle size={48} />
                <div className="font-mono text-xl">SYSTEM CRITICAL ERROR</div>
                <div className="font-mono text-sm opacity-80">{error}</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-bloomberg-black text-bloomberg-text font-sans selection:bg-bloomberg-orange selection:text-black">
            <TerminalHeader />

            <main className="p-6 max-w-[1600px] mx-auto space-y-6">

                {/* KPI ROW */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <MetricCard
                        label="Total EBITDA"
                        value={formatCurrency(totals.processedEbitda)}
                        subValue="Consolidated"
                        trend="up"
                    />
                    <MetricCard
                        label="Total Revenue"
                        value={formatCurrency(totals.processedRevenue)}
                        subValue="Consolidated"
                        color="text-white"
                    />
                    <MetricCard
                        label="EBITDA Margin"
                        value={`${margin.toFixed(2)}%`}
                        subValue="Overall Performance"
                        trend={margin > 30 ? 'up' : 'neutral'}
                        color={margin > 30 ? 'text-bloomberg-green' : 'text-bloomberg-orange'}
                    />
                    <MetricCard
                        label="Records Processed"
                        value={totals.count.toString()}
                        subValue="Total Transactions"
                        color="text-bloomberg-text"
                    />
                </div>

                {/* MAIN CHART ROW */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <EbitdaChart data={aggregatedData} />
                    </div>

                    {/* REGIONAL BREAKDOWN TABLE */}
                    <div className="bg-bloomberg-gray border border-bloomberg-border p-4 overflow-hidden flex flex-col h-[400px]">
                        <h3 className="text-bloomberg-orange font-bold uppercase mb-4 text-sm tracking-wider">Regional Breakdown</h3>
                        <div className="overflow-auto flex-1 custom-scrollbar">
                            <table className="w-full text-sm font-mono text-right">
                                <thead>
                                    <tr className="border-b border-bloomberg-border text-bloomberg-orange text-xs">
                                        <th className="text-left py-2 font-normal">REGION</th>
                                        <th className="py-2 font-normal">REV</th>
                                        <th className="py-2 font-normal">EBITDA</th>
                                        <th className="py-2 font-normal">%</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {aggregatedData.map((row) => (
                                        <tr key={row.region} className="border-b border-bloomberg-border/20 hover:bg-bloomberg-dark transition-colors">
                                            <td className="text-left py-2 text-white font-bold">{row.region}</td>
                                            <td className="py-2 text-gray-400">{formatCompact(row.revenue)}</td>
                                            <td className="py-2 text-bloomberg-green">{formatCompact(row.ebitda)}</td>
                                            <td className="py-2 text-bloomberg-orange">{row.margin.toFixed(1)}%</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
};
