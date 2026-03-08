const { useState, useEffect, useMemo } = React;
const {
    LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} = window.Recharts;

const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
};

const CHART_COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

/* SVG Icons */
const DollarIcon = () => <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const ShoppingBagIcon = () => <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>;
const TrendingUpIcon = () => <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;
const TagIcon = () => <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.39.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>;
const SearchIcon = () => <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const DashboardIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>;
const ChartIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const UsersIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
const FilterIcon = () => <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>;

// New Insight Icons
const TrophyIcon = () => <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>;
const ChannelIcon = () => <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>;
const StarIcon = () => <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>;
const LightningIcon = () => <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const SparklesIcon = () => <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>; // Repurposed lightning for magic if needed. Actually let's use a sparkle path: <svg viewBox="0 0 24 24"...  Wait, I will write the actual sparkle icon below:

const MagicIcon = () => <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>;
const KeyIcon = () => <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>;

/* UI Components */
const KPICard = ({ title, value, icon, colorClass, trend }) => (
    <div className="bg-white rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] p-6 transition-transform duration-300 hover:-translate-y-1">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
                <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
            </div>
            <div className={`p-4 rounded-xl ${colorClass}`}>
                {icon}
            </div>
        </div>
        {trend !== undefined && (
            <div className="mt-4 flex items-center text-sm">
                <span className={trend >= 0 ? 'text-emerald-500 font-medium' : 'text-red-500 font-medium'}>
                    {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
                </span>
                <span className="text-gray-400 ml-2">vs prev</span>
            </div>
        )}
    </div>
);

const HighlightCard = ({ title, value, icon, colorClass }) => (
    <div className="bg-white rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100 p-5 flex items-start space-x-4 hover:shadow-md transition-shadow">
        <div className={`p-3 rounded-xl ${colorClass}`}>
            {icon}
        </div>
        <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{title}</p>
            <p className="text-lg font-bold text-gray-900 mt-1">{value}</p>
        </div>
    </div>
);

const Sidebar = () => (
    <aside className="fixed inset-y-0 left-0 bg-white w-64 border-r border-gray-100 flex flex-col pt-6 z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        <div className="px-6 pb-6 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">V</span>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">VC Dash</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-4">
            <a href="#" className="flex items-center space-x-3 bg-indigo-50 text-indigo-600 px-4 py-3 rounded-xl font-medium transition-colors">
                <DashboardIcon />
                <span>Dashboard</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-gray-500 hover:bg-gray-50 px-4 py-3 rounded-xl font-medium transition-colors">
                <ChartIcon />
                <span>Analytics</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-gray-500 hover:bg-gray-50 px-4 py-3 rounded-xl font-medium transition-colors">
                <UsersIcon />
                <span>Customers</span>
            </a>
        </nav>
        
        <div className="p-6">
            <div className="bg-indigo-50 rounded-2xl p-4">
                <p className="text-sm font-medium text-indigo-900 mb-2">Pro Plan</p>
                <p className="text-xs text-indigo-700 mb-3">Maximize your analytics</p>
                <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 rounded-lg transition-colors">
                    Upgrade Now
                </button>
            </div>
        </div>
    </aside>
);

const Header = () => (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10">
        <div className="relative w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon />
            </div>
            <input 
                type="text" 
                placeholder="Search everywhere..." 
                className="pl-10 w-full bg-gray-50 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-0 rounded-xl py-2.5 text-sm transition-all shadow-sm"
            />
        </div>
        
        <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-gray-500 transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
            </button>
            <div className="w-10 h-10 rounded-full border-2 border-white shadow-md overflow-hidden bg-gray-200">
                <img src="https://ui-avatars.com/api/?name=Kai+Shen&background=random" alt="User profile" />
            </div>
        </div>
    </header>
);

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100">
                <p className="font-medium text-gray-900 mb-2">{label}</p>
                {payload.map((entry, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
                        <span>{entry.name}: <span className="font-semibold text-gray-900">{entry.name.toLowerCase().includes('revenue') ? formatCurrency(entry.value) : entry.value}</span></span>
                    </div>
                ))}
            </div>
        );
    }
    return null;
};

const Dashboard = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filter states
    const [dateRange, setDateRange] = useState('All Time');
    const [productFilter, setProductFilter] = useState('All');
    const [channelFilter, setChannelFilter] = useState('All');

    // AI states
    const [apiKey, setApiKey] = useState('');
    const [selectedModel, setSelectedModel] = useState('gemini-2.5-flash');
    const [aiLoading, setAiLoading] = useState(false);
    const [aiError, setAiError] = useState(null);
    const [aiResult, setAiResult] = useState(null);

    useEffect(() => {
        // Load API key from .env
        fetch('/.env')
            .then(res => res.text())
            .then(text => {
                const keyMatch = text.match(/GEMINI_API_KEY\s*=\s*(.*)/);
                if (keyMatch) {
                    setApiKey(keyMatch[1].trim());
                }
            })
            .catch(() => console.log('No .env file found or accessible.'));

        const loadCSV = async () => {
            try {
                const response = await fetch('/api/sales');
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const parsedData = await response.json();
                
                const dataWithParsedDates = parsedData.map(row => ({
                    ...row,
                    profit: (row.revenue || 0) - (row.cost || 0),
                    parsedDate: new Date(row.date).getTime()
                }));
                setData(dataWithParsedDates.sort((a,b) => a.parsedDate - b.parsedDate));
                setLoading(false);
            } catch (e) {
                setError(e.message);
                setLoading(false);
            }
        };

        loadCSV();
    }, []);

    // Select Available Filters
    const availableDates = useMemo(() => {
        if (!data.length) return [];
        return [...new Set(data.map(d => d.date))].sort();
    }, [data]);

    const availableProducts = useMemo(() => {
        if (!data.length) return [];
        return ['All', ...new Set(data.map(d => d.product))];
    }, [data]);

    const availableChannels = useMemo(() => {
        if (!data.length) return [];
        return ['All', ...new Set(data.map(d => d.channel))];
    }, [data]);

    // Apply Global Filters to Data Frame
    const filteredData = useMemo(() => {
        let result = data;
        if (dateRange !== 'All Time') result = result.filter(d => d.date === dateRange);
        if (productFilter !== 'All') result = result.filter(d => d.product === productFilter);
        if (channelFilter !== 'All') result = result.filter(d => d.channel === channelFilter);
        return result;
    }, [data, dateRange, productFilter, channelFilter]);

    // KPIs Generation
    const kpis = useMemo(() => {
        let revenue = 0, orders = 0, profit = 0;
        filteredData.forEach(row => {
            revenue += row.revenue;
            orders += row.orders;
            profit += row.profit;
        });
        return { revenue, orders, profit, aov: orders > 0 ? revenue / orders : 0 };
    }, [filteredData]);

    // Simple Data Insights calculations
    const simpleInsights = useMemo(() => {
        if (!filteredData.length) return { bestProduct: '-', bestChannel: '-', highestRevenueDay: '-', bestConvChannel: '-' };

        const productRevs = {};
        const channelRevs = {};
        const dayRevs = {};
        const channelConv = {}; 

        filteredData.forEach(r => {
            productRevs[r.product] = (productRevs[r.product] || 0) + r.revenue;
            channelRevs[r.channel] = (channelRevs[r.channel] || 0) + r.revenue;
            dayRevs[r.date] = (dayRevs[r.date] || 0) + r.revenue;
            
            if (!channelConv[r.channel]) channelConv[r.channel] = { visitors: 0, customers: 0 };
            channelConv[r.channel].visitors += r.visitors;
            channelConv[r.channel].customers += r.customers;
        });

        const getBest = (obj) => Object.entries(obj).sort((a,b) => b[1] - a[1])[0]?.[0] || '-';

        let bestConvChan = '-';
        let maxRate = -1;
        Object.entries(channelConv).forEach(([chan, stats]) => {
            if (stats.visitors > 0) {
                const rate = stats.customers / stats.visitors;
                if (rate > maxRate) {
                    maxRate = rate;
                    bestConvChan = chan;
                }
            }
        });

        return {
            bestProduct: getBest(productRevs),
            bestChannel: getBest(channelRevs),
            highestRevenueDay: getBest(dayRevs),
            bestConvChannel: bestConvChan !== '-' ? `${bestConvChan} (${(maxRate*100).toFixed(1)}%)` : '-'
        };
    }, [filteredData]);

    // Graph Data formatting
    const trendData = useMemo(() => {
        const grouped = {};
        filteredData.forEach(row => {
            if (!grouped[row.date]) grouped[row.date] = { date: row.date, revenue: 0, orders: 0 };
            grouped[row.date].revenue += row.revenue;
            grouped[row.date].orders += row.orders;
        });
        return Object.values(grouped).sort((a, b) => new Date(a.date) - new Date(b.date));
    }, [filteredData]);

    const channelData = useMemo(() => {
        const grouped = {};
        filteredData.forEach(row => {
            if (!grouped[row.channel]) grouped[row.channel] = { name: row.channel, value: 0 };
            grouped[row.channel].value += row.revenue;
        });
        return Object.values(grouped).sort((a, b) => b.value - a.value);
    }, [filteredData]);

    const productData = useMemo(() => {
        const grouped = {};
        filteredData.forEach(row => {
            if (!grouped[row.product]) grouped[row.product] = { name: row.product, revenue: 0 };
            grouped[row.product].revenue += row.revenue;
        });
        return Object.values(grouped).sort((a, b) => b.revenue - a.revenue).slice(0, 5);
    }, [filteredData]);


    // AI Request Handler
    const generateAIInsights = async () => {
        if (!apiKey) {
            setAiError("Please provide your Google Gemini API Key.");
            return;
        }
        setAiLoading(true);
        setAiError(null);
        setAiResult(null);

        const summaryText = `
        Analyze this business sales summary:
        Metrics: Total Revenue ($${kpis.revenue}), Total Orders (${kpis.orders}), Average Order Value ($${kpis.aov.toFixed(2)}), Total Profit ($${kpis.profit}).
        Top Highlights: Best Product (${simpleInsights.bestProduct}), Best Channel (${simpleInsights.bestChannel}), Best Converting Channel (${simpleInsights.bestConvChannel}), Highest Revenue Day (${simpleInsights.highestRevenueDay}).
        
        Provide strategic business insights based only on this context. Ensure each point is no more than 1 crisp business sentence.
        Respond STRICTLY in valid JSON matching this schema:
        {
            "alerts": ["string array of 2-3 alerts/risks observed"],
            "opportunities": ["string array of 2-3 growth opportunities"],
            "suggestions": ["string array of 2-3 actionable next steps"]
        }
        Do not include Markdown formatting natively, return only the raw JSON.`;

        try {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${selectedModel}:generateContent?key=${apiKey}`;
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: summaryText }] }],
                    generationConfig: { responseMimeType: "application/json" }
                })
            });
            
            const aiData = await response.json();
            
            if (!response.ok) {
                throw new Error(aiData.error?.message || 'API request failed');
            }
            
            const rawText = aiData.candidates[0].content.parts[0].text;
            setAiResult(JSON.parse(rawText));
        } catch (err) {
            setAiError("Failed to generate: " + err.message);
        } finally {
            setAiLoading(false);
        }
    };


    if (loading) {
        return (
            <div className="flex bg-gray-50 min-h-screen">
                <Sidebar />
                <div className="flex-1 ml-64 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
                </div>
            </div>
        );
    }

    if (error) {
         return (
            <div className="flex bg-gray-50 min-h-screen">
                <Sidebar />
                <div className="flex-1 ml-64 flex flex-col">
                    <Header />
                    <div className="p-8">
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
                            <h3 className="text-lg font-medium text-red-800">Error loading DataFrame</h3>
                            <p className="text-red-700 mt-2">{error}</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex bg-[#F8FAFC] min-h-screen font-sans text-gray-800">
            <Sidebar />
            
            <div className="flex-1 ml-64 flex flex-col min-h-screen w-[calc(100%-16rem)] overflow-x-hidden">
                <Header />
                
                <main className="flex-1 p-8 space-y-8 max-w-7xl">
                    {/* Header & Filters */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard Insights</h1>
                            <p className="text-gray-500 mt-1">Here's what's happening with your store.</p>
                        </div>
                        
                        <div className="flex items-center space-x-3 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
                            <div className="pl-3 pr-2 border-r border-gray-100 flex items-center">
                                <FilterIcon />
                            </div>
                            
                            <select 
                                className="bg-transparent border-0 text-sm font-medium text-gray-700 focus:ring-0 cursor-pointer"
                                value={dateRange}
                                onChange={(e) => setDateRange(e.target.value)}
                            >
                                <option value="All Time">All Dates</option>
                                {availableDates.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>

                            <div className="h-6 w-px bg-gray-100"></div>

                            <select 
                                className="bg-transparent border-0 text-sm font-medium text-gray-700 focus:ring-0 cursor-pointer"
                                value={productFilter}
                                onChange={(e) => setProductFilter(e.target.value)}
                            >
                                {availableProducts.map(p => <option key={p} value={p}>{p}</option>)}
                            </select>

                            <div className="h-6 w-px bg-gray-100"></div>

                            <select 
                                className="bg-transparent border-0 text-sm font-medium text-gray-700 focus:ring-0 cursor-pointer"
                                value={channelFilter}
                                onChange={(e) => setChannelFilter(e.target.value)}
                            >
                                {availableChannels.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* KPI Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <KPICard title="Total Revenue" value={formatCurrency(kpis.revenue)} icon={<DollarIcon />} colorClass="bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-indigo-200 shadow-lg" />
                        <KPICard title="Total Orders" value={formatNumber(kpis.orders)} icon={<ShoppingBagIcon />} colorClass="bg-gradient-to-br from-emerald-400 to-emerald-500 shadow-emerald-200 shadow-lg" />
                        <KPICard title="Total Profit" value={formatCurrency(kpis.profit)} icon={<TrendingUpIcon />} colorClass="bg-gradient-to-br from-amber-400 to-amber-500 shadow-amber-200 shadow-lg" />
                        <KPICard title="Average Order" value={formatCurrency(kpis.aov)} icon={<TagIcon />} colorClass="bg-gradient-to-br from-purple-500 to-purple-600 shadow-purple-200 shadow-lg" />
                    </div>

                    {/* Simple Highlights Panel */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <HighlightCard title="Best Product" value={simpleInsights.bestProduct} icon={<TrophyIcon />} colorClass="bg-indigo-50" />
                        <HighlightCard title="Best Channel" value={simpleInsights.bestChannel} icon={<ChannelIcon />} colorClass="bg-emerald-50" />
                        <HighlightCard title="Best Day" value={simpleInsights.highestRevenueDay} icon={<StarIcon />} colorClass="bg-amber-50" />
                        <HighlightCard title="Highest Conversion" value={simpleInsights.bestConvChannel} icon={<LightningIcon />} colorClass="bg-blue-50" />
                    </div>

                    {/* AI Insights Station */}
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 relative overflow-hidden">
                        {/* Decorative Background Fade */}
                        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-purple-50 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
                        
                        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                            <div>
                                <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center space-x-2">
                                    <MagicIcon />
                                    <span>Gemini Data Insights</span>
                                </h3>
                                <p className="text-sm text-gray-500 mt-2 max-w-xl">
                                    Send your realtime dashboard context directly to Google's Gemini. AI will cross-reference your KPIs with highlights to spot hidden risks and opportunities.
                                </p>
                            </div>
                            
                            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                                <select 
                                    value={selectedModel}
                                    onChange={e => setSelectedModel(e.target.value)}
                                    className="w-full sm:w-auto text-sm font-medium border-gray-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 bg-white shadow-sm py-2.5 cursor-pointer"
                                >
                                    <option value="gemini-2.5-flash">Gemini 2.5 Flash (GA - Fast & Free)</option>
                                    <option value="gemini-2.0-flash">Gemini 2.0 Flash (Stable Free)</option>
                                    <option value="gemini-1.5-flash">Gemini 1.5 Flash (Reliable Free)</option>
                                    <option value="gemini-2.5-pro">Gemini 2.5 Pro (Powerful GA)</option>
                                </select>
                                <button 
                                    onClick={generateAIInsights}
                                    disabled={aiLoading}
                                    className="w-full sm:w-auto bg-gray-900 border border-transparent shadow-md hover:bg-gray-800 text-white text-sm font-semibold py-2.5 px-5 rounded-xl transition-all flex items-center justify-center space-x-2 disabled:opacity-60 cursor-pointer"
                                >
                                    {aiLoading ? (
                                        <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
                                    ) : <MagicIcon />}
                                    <span>{aiLoading ? 'Analyzing...' : 'Generate Insights'}</span>
                                </button>
                            </div>
                        </div>

                        {aiError && (
                            <div className="relative z-10 bg-red-50 text-red-700 p-4 rounded-xl text-sm border border-red-200 font-medium">
                                ⚠ {aiError}
                            </div>
                        )}

                        {aiResult && (
                            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up">
                                {/* Alerts */}
                                <div className="bg-red-50/50 rounded-2xl p-6 border border-red-100 hover:shadow-md transition-shadow">
                                    <h4 className="font-bold text-red-800 mb-4 flex items-center text-sm uppercase tracking-wide">
                                        <span className="w-2.5 h-2.5 rounded-full bg-red-500 mr-2.5 shadow-sm"></span> 
                                        Alerts & Risks
                                    </h4>
                                    <ul className="space-y-3">
                                        {aiResult.alerts?.map((item, i) => (
                                            <li key={i} className="text-sm text-gray-800 font-medium leading-relaxed flex items-start">
                                                <span className="text-red-400 mr-2 shrink-0">→</span> <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                {/* Opportunities */}
                                <div className="bg-emerald-50/50 rounded-2xl p-6 border border-emerald-100 hover:shadow-md transition-shadow">
                                    <h4 className="font-bold text-emerald-800 mb-4 flex items-center text-sm uppercase tracking-wide">
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-2.5 shadow-sm"></span> 
                                        Opportunities
                                    </h4>
                                    <ul className="space-y-3">
                                        {aiResult.opportunities?.map((item, i) => (
                                            <li key={i} className="text-sm text-gray-800 font-medium leading-relaxed flex items-start">
                                                <span className="text-emerald-400 mr-2 shrink-0">→</span> <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                {/* Suggestions */}
                                <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100 hover:shadow-md transition-shadow">
                                    <h4 className="font-bold text-blue-800 mb-4 flex items-center text-sm uppercase tracking-wide">
                                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 mr-2.5 shadow-sm"></span> 
                                        Action Plan
                                    </h4>
                                    <ul className="space-y-3">
                                        {aiResult.suggestions?.map((item, i) => (
                                            <li key={i} className="text-sm text-gray-800 font-medium leading-relaxed flex items-start">
                                                <span className="text-blue-400 mr-2 shrink-0">→</span> <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Revenue Trend Line Chart */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:col-span-2">
                            <h3 className="text-lg font-semibold text-gray-900 mb-6">Revenue Trend</h3>
                            <div className="h-72 w-full">
                                {trendData.length > 0 ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={trendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} dy={10} />
                                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} tickFormatter={(val) => `$${val/1000}k`} />
                                            <Tooltip content={<CustomTooltip />} />
                                            <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#4F46E5" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6, strokeWidth: 0}} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="h-full flex items-center justify-center text-gray-400">No data available for selected filters</div>
                                )}
                            </div>
                        </div>

                        {/* Revenue by Channel Pie Chart */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-6">Revenue by Channel</h3>
                            <div className="h-72 w-full">
                                {channelData.length > 0 ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie data={channelData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                                {channelData.map((entry, index) => <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />)}
                                            </Pie>
                                            <Tooltip formatter={(value) => formatCurrency(value)} />
                                            <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{fontSize: '14px', color: '#475569'}} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="h-full flex items-center justify-center text-gray-400">No data available</div>
                                )}
                            </div>
                        </div>

                        {/* Top Products Bar Chart */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:col-span-3">
                            <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Products by Revenue</h3>
                            <div className="h-80 w-full">
                                {productData.length > 0 ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={productData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                                            <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} tickFormatter={(val) => `$${val/1000}k`} />
                                            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12, fontWeight: 500}} />
                                            <Tooltip content={<CustomTooltip />} cursor={{fill: '#F1F5F9'}} />
                                            <Bar dataKey="revenue" name="Revenue" fill="#10B981" radius={[0, 4, 4, 0]} barSize={32} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="h-full flex items-center justify-center text-gray-400">No data available</div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Table Section */}
                    <div className="bg-white rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-gray-100 overflow-hidden">
                        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-white/50">
                            <h2 className="text-lg font-semibold text-gray-900">Breakdown</h2>
                            <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-lg transition-colors">
                                Export CSV
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left whitespace-nowrap">
                                <thead>
                                    <tr className="bg-gray-50/50 text-gray-500 text-xs uppercase tracking-wider">
                                        <th className="px-6 py-4 font-semibold">Date</th>
                                        <th className="px-6 py-4 font-semibold">Product</th>
                                        <th className="px-6 py-4 font-semibold">Channel</th>
                                        <th className="px-6 py-4 font-semibold text-right">Orders</th>
                                        <th className="px-6 py-4 font-semibold text-right">Revenue</th>
                                        <th className="px-6 py-4 font-semibold text-right">Cost</th>
                                        <th className="px-6 py-4 font-semibold text-right">Profit</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filteredData.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-gray-50/50 transition-colors group">
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {row.date ? new Date(row.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '-'}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-xs">
                                                        {row.product ? row.product.charAt(0) : '?'}
                                                    </div>
                                                    <span>{row.product || '-'}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium 
                                                    ${row.channel === 'Direct' ? 'bg-purple-50 text-purple-700 border border-purple-100' : ''}
                                                    ${row.channel === 'Facebook Ads' ? 'bg-blue-50 text-blue-700 border border-blue-100' : ''}
                                                    ${row.channel === 'Google Ads' ? 'bg-orange-50 text-orange-700 border border-orange-100' : ''}
                                                    ${!['Direct', 'Facebook Ads', 'Google Ads'].includes(row.channel) ? 'bg-gray-100 text-gray-700' : ''}
                                                `}>
                                                    {row.channel || '-'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-right font-medium text-gray-700">
                                                {row.orders}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-right font-medium text-gray-900">
                                                {formatCurrency(row.revenue)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-right text-gray-500">
                                                {formatCurrency(row.cost)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-right font-semibold text-emerald-600">
                                                {formatCurrency(row.profit)}
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredData.length === 0 && (
                                        <tr>
                                            <td colSpan="7" className="px-6 py-8 text-center text-gray-400">
                                                No data records found for selected filters.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Dashboard />);
