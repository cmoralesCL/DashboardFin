export interface FinancialRecord {
    Trimestre: string;
    Region: string;
    Sector: string;
    Unidad_Negocio: string;
    Ingresos: number;
    Costo_Ventas: number;
    Utilidad_Bruta: number;
    Gastos_Operativos: number;
    Utilidad_Operativa: number;
    Depreciacion: number;
    Amortizacion: number;
    EBITDA: number;
    Margen_EBITDA_Pct: number;
    Gastos_Financieros: number;
    Impuestos: number;
    Utilidad_Neta: number;
}

export interface AggregatedData {
    region: string;
    totalEbitda: number;
    totalRevenue: number;
}
