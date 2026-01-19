import React from 'react';
import { Terminal, Clock, ShieldCheck, Wifi } from 'lucide-react';

export const TerminalHeader: React.FC = () => {
    const [time, setTime] = React.useState(new Date());

    React.useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <header className="bg-bloomberg-gray text-bloomberg-orange border-b border-bloomberg-orange flex justify-between items-center px-4 py-2 text-sm font-mono uppercase tracking-widest sticky top-0 z-50">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 font-bold">
                    <Terminal size={18} />
                    <span>FINANCIAL TERMINAL <span className="text-white text-xs opacity-50 ml-1">v2.4.0</span></span>
                </div>
                <div className="h-4 w-px bg-bloomberg-orange opacity-50 mx-2"></div>
                <div className="text-bloomberg-text text-xs">Connected to: LOCAL_CSV_DB</div>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-bloomberg-green">
                    <ShieldCheck size={14} />
                    <span>SECURE</span>
                </div>
                <div className="flex items-center gap-2 text-bloomberg-text">
                    <Wifi size={14} />
                    <span>ONLINE</span>
                </div>
                <div className="flex items-center gap-2 font-bold text-white bg-bloomberg-dim-orange px-2 py-0.5 rounded-sm">
                    <Clock size={14} />
                    <span>{time.toLocaleTimeString()}</span>
                </div>
            </div>
        </header>
    );
};
