
"use client";
import React, { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Zap, BookOpen, Minus, Plus, TrendingUp, Phone, ArrowUp, ArrowDown, ChevronDown } from 'lucide-react';
import Marquee from "react-fast-marquee";

// --- DATA PROCESSING ---
const goldToday = [
    { purity: '24K', rate: 12420, change: 93.00 },
    { purity: '22K', rate: 11385, change: 85.00 },
    { purity: '18K', rate: 9315, change: 70.00 },
];
const silverToday = { name: 'Silver', rate: 170, change: 3.00 };

const historicalDataRaw = [
    { date: '28/Sep', '24k': 11700, '22k': 10725, silver: 159.00 },
    { date: '29/Sep', '24k': 11749, '22k': 10770, silver: 160.00 },
    { date: '30/Sep', '24k': 11847, '22k': 10860, silver: 161.00 },
    { date: '01/Oct', '24k': 11945, '22k': 10950, silver: 161.00 },
    { date: '02/Oct', '24k': 11945, '22k': 10950, silver: 164.00 },
    { date: '03/Oct', '24k': 11890, '22k': 10900, silver: 162.00 },
    { date: '04/Oct', '24k': 11945, '22k': 10950, silver: 165.00 },
    { date: '05/Oct', '24k': 11945, '22k': 10950, silver: 165.00 },
    { date: '06/Oct', '24k': 12136, '22k': 11125, silver: 167.00 },
    { date: '07/Oct', '24k': 12327, '22k': 11300, silver: 167.00 },
    { date: '08/Oct', '24k': 12420, '22k': 11385, silver: 170.00 },
];

const processedHistoricalData = historicalDataRaw.slice(1).map((day, i, arr) => {
    const prevDay = i === 0 ? historicalDataRaw[0] : arr[i - 1];
    return { ...day, '24k_change': day['24k'] - prevDay['24k'], '22k_change': day['22k'] - prevDay['22k'], silver_change: day.silver - prevDay.silver };
}).reverse();

const marqueeData = [
    { label: 'COMEX Gold', value: '$2,350.50', change: '+0.25%' },
    { label: 'MCX Gold', value: '₹72,890', change: '-0.10%' },
    { label: 'USD/INR', value: '₹83.50', change: '+0.05%' },
    { label: 'Global Silver', value: '$30.15', change: '+1.15%' },
];

const buyingGuideContent = [
    { q: 'What is the difference between 24K, 22K, and 18K gold?', a: 'Purity. 24K is 99.9% pure gold, 22K is 91.6% gold (mixed with alloys for durability), and 18K is 75% gold.' },
    { q: 'What does "Hallmark Certified" mean?', a: 'It is a government-backed guarantee of purity and fineness. Always look for the BIS Hallmark on gold jewelry in India.' },
    { q: 'How are live gold prices determined?', a: 'Prices are determined by a combination of global market trends (like COMEX), local market demand, currency rates (USD/INR), and import duties.' },
];

// --- Helper Components ---
const LiveIndicator = () => (
    <div className="flex items-center"><span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span></span><span className="ml-3 text-sm font-medium text-green-600">Live</span></div>
);

const PriceChange = ({ change, isTable }) => {
    if (change === undefined || change === 0) return <span className={`font-semibold ${isTable ? 'text-xs text-gray-500' : 'text-sm text-gray-500'}`}>-</span>;
    const isPositive = change > 0;
    const Icon = isPositive ? ArrowUp : ArrowDown;
    const color = isPositive ? 'text-green-500' : 'text-red-500';
    const size = isTable ? 'text-xs' : 'text-sm';
    return (<span className={`inline-flex items-center font-bold ${size} ${color}`}><Icon className={`mr-1 ${isTable ? 'h-3 w-3' : 'h-4 w-4'}`} />{Math.abs(change).toFixed(2)}</span>);
};

const AccordionItem = ({ item, isOpen, onClick }) => (<div className="border-b border-gray-200 py-4"><button onClick={onClick} className="w-full flex justify-between items-center text-left font-semibold text-lg text-gray-800">{item.q}{isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}</button>{isOpen && <p className="mt-3 text-gray-600 pr-4">{item.a}</p>}</div>);

// --- Main Feature Components ---
const TodayRates = () => {
    const allRates = [...goldToday, silverToday];
    return (<section className="mb-12"><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{allRates.map(item => (<div key={item.purity || item.name} className="bg-white rounded-xl shadow-lg p-5 border border-gray-200 text-center"><p className="font-bold text-lg text-gray-800">{item.purity || item.name} (1g)</p><p className="text-3xl font-bold text-gray-900 my-2">₹{item.rate.toLocaleString('en-IN')}</p><div className="flex items-center justify-center"><PriceChange change={item.change} /></div></div>))}</div></section>);
};

const HistoricalData = () => (
    <section className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200 mt-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Historical Rates (Last 10 Days)</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div><h3 className="text-xl font-bold text-center mb-4 text-gray-800">Gold Price History (1g)</h3><div className="overflow-x-auto rounded-lg border border-gray-200"><table className="w-full min-w-max"><thead><tr><th className="p-3 text-left font-semibold text-gray-600">Date</th><th className="p-3 text-right font-semibold text-gray-600">24K</th><th className="p-3 text-right font-semibold text-gray-600">22K</th></tr></thead><tbody>{processedHistoricalData.map(d => (<tr key={d.date} className="border-t bg-white hover:bg-yellow-50"><td className="p-3 text-sm text-gray-700 whitespace-nowrap">{d.date}</td><td className="p-3 text-right whitespace-nowrap">₹{d['24k'].toLocaleString('en-IN')} <PriceChange change={d['24k_change']} isTable={true} /></td><td className="p-3 text-right whitespace-nowrap">₹{d['22k'].toLocaleString('en-IN')} <PriceChange change={d['22k_change']} isTable={true} /></td></tr>))}</tbody></table></div></div>
            <div><h3 className="text-xl font-bold text-center mb-4 text-gray-800">Silver Price History (1g)</h3><div className="overflow-x-auto rounded-lg border border-gray-200"><table className="w-full min-w-max"><thead><tr><th className="p-3 text-left font-semibold text-gray-600">Date</th><th className="p-3 text-right font-semibold text-gray-600">Price</th></tr></thead><tbody>{processedHistoricalData.map(d => (<tr key={d.date} className="border-t bg-white hover:bg-gray-50"><td className="p-3 text-sm text-gray-700 whitespace-nowrap">{d.date}</td><td className="p-3 text-right whitespace-nowrap">₹{d.silver.toLocaleString('en-IN')} <PriceChange change={d.silver_change} isTable={true} /></td></tr>))}</tbody></table></div></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
            <div><h3 className="text-xl font-bold text-center mb-4 text-gray-800">Gold Price Trend</h3><ResponsiveContainer width="100%" height={300}><AreaChart data={historicalDataRaw.slice(1)} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}><defs><linearGradient id="colorGold24k" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#facc15" stopOpacity={0.8}/><stop offset="95%" stopColor="#facc15" stopOpacity={0}/></linearGradient><linearGradient id="colorGold22k" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ca8a04" stopOpacity={0.8}/><stop offset="95%" stopColor="#ca8a04" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" /><XAxis dataKey="date" stroke="#4b5563" /><YAxis stroke="#ca8a04" tickFormatter={(v) => `₹${v.toLocaleString()}`} /><Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(5px)' }} formatter={(v, n) => [`₹${v.toLocaleString()}`, n]}/><Legend /><Area type="monotone" dataKey="24k" name="Gold 24K" stroke="#facc15" fillOpacity={1} fill="url(#colorGold24k)" strokeWidth={2} dot={{ r: 3 }} /><Area type="monotone" dataKey="22k" name="Gold 22K" stroke="#ca8a04" fillOpacity={1} fill="url(#colorGold22k)" strokeWidth={2} dot={{ r: 3 }} /></AreaChart></ResponsiveContainer></div>
            <div><h3 className="text-xl font-bold text-center mb-4 text-gray-800">Silver Price Trend</h3><ResponsiveContainer width="100%" height={300}><AreaChart data={historicalDataRaw.slice(1)} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}><defs><linearGradient id="colorSilver" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#9ca3af" stopOpacity={0.8}/><stop offset="95%" stopColor="#9ca3af" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" /><XAxis dataKey="date" stroke="#4b5563" /><YAxis stroke="#9ca3af" tickFormatter={(v) => `₹${v.toLocaleString()}`} /><Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(5px)' }} formatter={(v, n) => [`₹${v.toLocaleString()}`, n]}/><Legend /><Area type="monotone" dataKey="silver" name="Silver" stroke="#9ca3af" fillOpacity={1} fill="url(#colorSilver)" strokeWidth={2} dot={{ r: 3 }} /></AreaChart></ResponsiveContainer></div>
        </div>
    </section>
);

const QuickPriceCalculator = () => {
    const [metal, setMetal] = useState('gold');
    const [weight, setWeight] = useState('10');
    const [purity, setPurity] = useState('24K');
    const handleWeightChange = (e) => {
        const { value } = e.target;
        if (value === '' || /^[0-9]*\.?\d{0,2}$/.test(value)) setWeight(value);
    };
    const calculatedPrice = useMemo(() => {
        const weightInGrams = parseFloat(weight) || 0;
        let rate = 0;
        if (metal === 'gold') {
            const rateInfo = goldToday.find(g => g.purity === purity);
            if (rateInfo) rate = rateInfo.rate;
        } else {
            rate = silverToday.rate;
        }
        return (weightInGrams * rate).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }, [metal, weight, purity]);

    return (
        <section className="bg-white rounded-2xl shadow-lg p-8 my-12 border border-gray-200"><h2 className="text-3xl font-bold text-center mb-2 text-gray-800">Quick Price Calculator</h2><p className="text-center text-gray-500 mb-8">Get an instant estimate for your investment.</p><div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start"><div className="space-y-6"><div className="flex justify-center"><div className="inline-flex rounded-md shadow-sm"><button onClick={() => setMetal('gold')} className={`px-6 py-2 text-lg font-semibold rounded-l-lg border border-gray-300 ${metal === 'gold' ? 'bg-yellow-500 text-white' : 'bg-white text-gray-700'}`}>Gold</button><button onClick={() => setMetal('silver')} className={`px-6 py-2 text-lg font-semibold rounded-r-lg border border-gray-300 ${metal === 'silver' ? 'bg-gray-500 text-white' : 'bg-white text-gray-700'}`}>Silver</button></div></div><div><label className="block text-sm font-medium text-gray-700">Weight (in grams)</label><input type="text" value={weight} onChange={handleWeightChange} onKeyDown={(e) => { if (e.key === 'e' || e.key === 'E') e.preventDefault(); }} className="mt-1 block w-full p-3 border border-gray-300 rounded-md text-xl" placeholder="e.g., 10.50"/></div><div>{metal === 'gold' && (<div><label className="block text-sm font-medium text-gray-700">Purity</label><div className="relative mt-1"><select value={purity} onChange={(e) => setPurity(e.target.value)} className="block w-full p-3 border border-gray-300 rounded-md text-xl appearance-none bg-white"><option>24K</option><option>22K</option><option>18K</option></select><ChevronDown className="h-6 w-6 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" /></div></div>)}</div></div><div className="text-center bg-gray-50 rounded-lg p-8 h-full flex flex-col justify-center"><p className="text-xl text-gray-600">Estimated Value:</p><p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 my-2 break-words">₹{calculatedPrice}</p></div></div></section>
    );
};

const InvestmentOptions = () => (<section className="my-12"><div className="text-center mb-8"><h2 className="text-3xl font-bold text-gray-900">Services & Investment Options</h2><p className="text-gray-600 mt-2">Leverage market rates for your financial goals.</p></div><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 flex items-center"><TrendingUp className="w-10 h-10 text-yellow-500 mr-5"/><div><h3 className="font-bold text-lg">Gold Savings Plan</h3><p className="text-gray-600 text-sm">Start a systematic plan to accumulate gold over time.</p><button className="text-yellow-600 font-bold text-sm mt-2">Learn More &rarr;</button></div></div><div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 flex items-center"><Phone className="w-10 h-10 text-yellow-500 mr-5"/><div><h3 className="font-bold text-lg">Book a Consultation</h3><p className="text-gray-600 text-sm">Speak with our experts for personalized advice.</p><button className="text-yellow-600 font-bold text-sm mt-2">Book Now &rarr;</button></div></div></div></section>);

const GoldBuyingGuide = () => {
    const [openIndex, setOpenIndex] = useState(null);
    const handleClick = (index) => setOpenIndex(openIndex === index ? null : index);
    return (<section className="my-12"><div className="text-center mb-8"><h2 className="text-3xl font-bold text-gray-900 flex items-center justify-center"><BookOpen className="w-8 h-8 mr-3"/> Gold Buying Guide</h2></div><div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">{buyingGuideContent.map((item, i) => <AccordionItem key={i} item={item} isOpen={openIndex === i} onClick={() => handleClick(i)} />)}</div></section>);
};



// --- Grand Parent Component ---
const GoldSilverRates = () => {
  return (
    <>
      <div className="bg-gray-800 text-white py-2 shadow-md"><Marquee gradient={false} speed={60}>{marqueeData.map(item => (<div key={item.label} className="mx-6 flex items-baseline"><span className="font-semibold text-sm opacity-90">{item.label}:</span><span className="ml-2 font-bold text-md">{item.value}</span>{item.change && <span className={`ml-2 text-xs font-bold ${item.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{item.change}</span>}</div>))}</Marquee></div>
      <div className="bg-[#F0F0F5]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <header className="text-center mt-8 mb-12"><div className="flex justify-center items-center mb-2"><h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mr-4">Gold & Silver Rates</h1><LiveIndicator /></div><p className="text-lg text-gray-600">Live from the Chennai Market</p></header>
            <TodayRates />
            <HistoricalData />
            <QuickPriceCalculator />
            <InvestmentOptions />
            <GoldBuyingGuide />
        </div>
      </div>
    </>
  );
};

export default GoldSilverRates;
