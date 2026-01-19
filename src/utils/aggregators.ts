import type { FinancialRecord } from '../types/FinancialData';

export const aggregateByRegion = (data: FinancialRecord[]) => {
    const regionMap = new Map<string, { revenue: number; ebitda: number }>();

    data.forEach((record) => {
        if (!record.Region) return;

        const current = regionMap.get(record.Region) || { revenue: 0, ebitda: 0 };

        regionMap.set(record.Region, {
            revenue: current.revenue + (record.Ingresos || 0),
            ebitda: current.ebitda + (record.EBITDA || 0),
        });
    });

    return Array.from(regionMap.entries()).map(([region, values]) => ({
        region,
        revenue: values.revenue,
        ebitda: values.ebitda,
        margin: values.revenue ? (values.ebitda / values.revenue) * 100 : 0
    })).sort((a, b) => b.ebitda - a.ebitda);
};

export const calculateTotals = (data: FinancialRecord[]) => {
    return data.reduce((acc, curr) => ({
        processedRevenue: acc.processedRevenue + (curr.Ingresos || 0),
        processedEbitda: acc.processedEbitda + (curr.EBITDA || 0),
        count: acc.count + 1
    }), { processedRevenue: 0, processedEbitda: 0, count: 0 });
};
