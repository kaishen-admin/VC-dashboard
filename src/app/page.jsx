'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
    LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

/* SVG Icons (Keep original custom SVG paths for design consistency) */
const DollarIcon = () => <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const ShoppingBagIcon = () => <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>;
const TrendingUpIcon = () => <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;
const TagIcon = () => <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.39.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>;
const SearchIcon = () => <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const DashboardIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>;
const ChartIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const UsersIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
const FilterIcon = () => <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>;
const TrophyIcon = () => <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>;
const ChannelIcon = () => <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>;
const StarIcon = () => <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>;
const LightningIcon = () => <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const MagicIcon = () => <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>;

/* Helper Utilities */
const formatCurrency = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
const formatNumber = (value) => new Intl.NumberFormat('en-US').format(value);
const CHART_COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

/* UI Sub-Components */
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
    <div className="bg-white rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100 p-5 flex items-start space-x-4 hover:shadow-md transition-shadow uppercase tracking-widest">
        <div className={`p-3 rounded-xl ${colorClass}`}>
            {icon}
        </div>
        <div className="flex-1">
            <p className="text-[10px] font-bold text-gray-400 mb-1">{title}</p>
            <p className="text-sm font-bold text-gray-800 break-words line-clamp-2 leading-tight">{value}</p>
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
            <a href="#" className="flex items-center space-x-3 bg-indigo-50 text-indigo-600 px-4 py-3 rounded-xl font-medium">
                <DashboardIcon />
                <span>Dashboard</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-gray-500 hover:bg-gray-50 px-4 py-3 rounded-xl font-medium">
                <ChartIcon />
                <span>Analytics</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-gray-500 hover:bg-gray-50 px-4 py-3 rounded-xl font-medium">
                <UsersIcon />
                <span>Customers</span>
            </a>
        </nav>
    </aside>
);

const Header = () => (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10 w-full">
        <div className="relative w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon />
            </div>
            <input type="text" placeholder="Search everywhere..." className="pl-10 w-full bg-gray-50 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-0 rounded-xl py-2.5 text-sm transition-all shadow-sm" />
        </div>
        <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border-2 border-white shadow-sm">KS</div>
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

/* Main Component */
export default function Dashboard() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filters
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
        const loadInitialData = async () => {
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
        loadInitialData();
    }, []);

    const availableDates = useMemo(() => (!data.length ? [] : [...new Set(data.map(d => d.date))].sort()), [data]);
    const availableProducts = useMemo(() => (!data.length ? [] : ['All', ...new Set(data.map(d => d.product))]), [data]);
    const availableChannels = useMemo(() => (!data.length ? [] : ['All', ...new Set(data.map(d => d.channel))]), [data]);

    const filteredData = useMemo(() => {
        let result = data;
        if (dateRange !== 'All Time') result = result.filter(d => d.date === dateRange);
        if (productFilter !== 'All') result = result.filter(d => d.product === productFilter);
        if (channelFilter !== 'All') result = result.filter(d => d.channel === channelFilter);
        return result;
    }, [data, dateRange, productFilter, channelFilter]);

    const kpis = useMemo(() => {
        let revenue = 0, orders = 0, profit = 0;
        filteredData.forEach(row => {
            revenue += row.revenue;
            orders += row.orders;
            profit += row.profit;
        });
        return { revenue, orders, profit, aov: orders > 0 ? revenue / orders : 0 };
    }, [filteredData]);

    const simpleInsights = useMemo(() => {
        if (!filteredData.length) return { bestProduct: '-', bestChannel: '-', highestRevenueDay: '-', bestConvChannel: '-' };
        const productRevs = {}, channelRevs = {}, dayRevs = {}, channelConv = {}; 
        filteredData.forEach(r => {
            productRevs[r.product] = (productRevs[r.product] || 0) + r.revenue;
            channelRevs[r.channel] = (channelRevs[r.channel] || 0) + r.revenue;
            dayRevs[r.date] = (dayRevs[r.date] || 0) + r.revenue;
            if (!channelConv[r.channel]) channelConv[r.channel] = { visitors: 0, customers: 0 };
            channelConv[r.channel].visitors += r.visitors;
            channelConv[r.channel].customers += r.customers;
        });
        const getBest = (obj) => Object.entries(obj).sort((a,b) => b[1] - a[1])[0]?.[0] || '-';
        let bestConvChan = '-', maxRate = -1;
        Object.entries(channelConv).forEach(([chan, stats]) => {
            if (stats.visitors > 0) {
                const rate = stats.customers / stats.visitors;
                if (rate > maxRate) { maxRate = rate; bestConvChan = chan; }
            }
        });
        return {
            bestProduct: getBest(productRevs),
            bestChannel: getBest(channelRevs),
            highestRevenueDay: getBest(dayRevs),
            bestConvChannel: bestConvChan !== '-' ? `${bestConvChan} (${(maxRate*100).toFixed(1)}%)` : '-'
        };
    }, [filteredData]);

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

    const generateAIInsights = async () => {
        setAiLoading(true);
        setAiError(null);
        setAiResult(null);

        const summaryText = `Analyze dashboard data: Revenue $${kpis.revenue}, Orders ${kpis.orders}, Profit $${kpis.profit}. Best Product: ${simpleInsights.bestProduct}, Best Channel: ${simpleInsights.bestChannel}. Provide strictly JSON {alerts: [], opportunities: [], suggestions: []}.`;

        try {
            // Note: In production, API key should be handled on server-side Next.js route for security, 
            // but for parity with original design we keep this logic client-side if no ENV setup.
            // Better to move to server-side eventually!
            const response = await fetch('/api/ai-insights', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    summary: summaryText,
                    model: selectedModel
                })
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error || 'Failed');
            setAiResult(result);
        } catch (err) {
            setAiError(err.message);
        } finally {
            setAiLoading(false);
        }
    };

    if (loading) return <div className="flex bg-gray-50 min-h-screen items-center justify-center h-full"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div></div>;

    return (
        <div className="flex bg-[#F8FAFC] min-h-screen font-sans text-gray-800">
            <Sidebar />
            <div className="flex-1 ml-64 flex flex-col min-h-screen w-[calc(100%-16rem)] overflow-x-hidden">
                <Header />
                <main className="flex-1 p-8 space-y-8 max-w-7xl">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard Insights</h1>
                            <p className="text-gray-500 mt-1">Real-time performance analytics.</p>
                        </div>
                        <div className="flex items-center space-x-3 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 pr-5">
                            <div className="pl-3 pr-2 border-r border-gray-100 flex items-center"><FilterIcon /></div>
                            <select className="bg-transparent border-0 text-sm font-medium text-gray-700 outline-none" value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
                                <option value="All Time">All Dates</option>
                                {availableDates.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                            <div className="h-6 w-px bg-gray-100 mx-2"></div>
                            <select className="bg-transparent border-0 text-sm font-medium text-gray-700 outline-none" value={channelFilter} onChange={(e) => setChannelFilter(e.target.value)}>
                                {availableChannels.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <KPICard title="Total Revenue" value={formatCurrency(kpis.revenue)} icon={<DollarIcon />} colorClass="bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-indigo-200 shadow-lg" />
                        <KPICard title="Total Orders" value={formatNumber(kpis.orders)} icon={<ShoppingBagIcon />} colorClass="bg-gradient-to-br from-emerald-400 to-emerald-500 shadow-emerald-200 shadow-lg" />
                        <KPICard title="Total Profit" value={formatCurrency(kpis.profit)} icon={<TrendingUpIcon />} colorClass="bg-gradient-to-br from-amber-400 to-amber-500 shadow-amber-200 shadow-lg" />
                        <KPICard title="Average Order" value={formatCurrency(kpis.aov)} icon={<TagIcon />} colorClass="bg-gradient-to-br from-purple-500 to-purple-600 shadow-purple-200 shadow-lg" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <HighlightCard title="Best Product" value={simpleInsights.bestProduct} icon={<TrophyIcon />} colorClass="bg-indigo-50" />
                        <HighlightCard title="Best Channel" value={simpleInsights.bestChannel} icon={<ChannelIcon />} colorClass="bg-emerald-50" />
                        <HighlightCard title="Best Day" value={simpleInsights.highestRevenueDay} icon={<StarIcon />} colorClass="bg-amber-50" />
                        <HighlightCard title="Top Conversion" value={simpleInsights.bestConvChannel} icon={<LightningIcon />} colorClass="bg-blue-50" />
                    </div>

                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-60"></div>
                        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                            <div>
                                <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center space-x-2">
                                    <MagicIcon /> <span>Gemini Insights</span>
                                </h3>
                                <p className="text-sm text-gray-500 mt-2 max-w-xl">AI analyzing your live metrics for hidden opportunities.</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <select className="text-sm font-medium border-gray-200 rounded-xl bg-white shadow-sm py-2 px-4 outline-none" value={selectedModel} onChange={e => setSelectedModel(e.target.value)}>
                                    <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
                                    <option value="gemini-2.0-flash">Gemini 2.0 Flash</option>
                                    <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
                                </select>
                                <button onClick={generateAIInsights} disabled={aiLoading} className="bg-gray-900 hover:bg-black text-white px-6 py-2.5 rounded-xl font-semibold flex items-center space-x-2 transition-all disabled:opacity-50">
                                    {aiLoading ? <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-400 border-t-white" /> : <MagicIcon />}
                                    <span>Generate</span>
                                </button>
                            </div>
                        </div>

                        {aiError && <div className="bg-red-50 text-red-600 p-4 rounded-xl text-xs mb-6 border border-red-100">⚠️ {aiError}</div>}
                        
                        {aiResult && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {['alerts', 'opportunities', 'suggestions'].map((key) => (
                                    <div key={key} className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100">
                                        <h4 className="font-bold text-gray-900 mb-4 text-xs uppercase tracking-widest">{key}</h4>
                                        <ul className="space-y-3">
                                            {aiResult[key]?.map((item, i) => (
                                                <li key={i} className="text-sm text-gray-600 leading-snug flex items-start">
                                                    <span className="text-indigo-400 mr-2">●</span> {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:col-span-2">
                            <h3 className="text-lg font-semibold text-gray-800 mb-6 font-bold uppercase tracking-widest text-xs">Revenue Trend</h3>
                            <div className="h-72 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={trendData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10}} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10}} tickFormatter={(val) => `$${val/1000}k`} />
                                        <Tooltip content={<CustomTooltip />} />
                                        <Line type="monotone" dataKey="revenue" stroke="#4F46E5" strokeWidth={3} dot={{r: 4, strokeWidth: 2, fill: '#fff'}} activeDot={{r: 6}} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-6 font-bold uppercase tracking-widest text-xs">By Channel</h3>
                            <div className="h-72 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={channelData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                            {channelData.map((e, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
