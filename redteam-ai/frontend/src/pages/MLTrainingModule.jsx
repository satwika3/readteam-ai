import React, { useState, useEffect } from 'react';
import { Cpu, Database, Activity, GitCommit, Play, Pause, RefreshCw, Layers, ShieldAlert, CheckCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Initial mock data for the training visualization
const initialChartData = [
    { epoch: 0, accuracy: 45, loss: 80 },
    { epoch: 10, accuracy: 55, loss: 65 },
    { epoch: 20, accuracy: 62, loss: 55 },
    { epoch: 30, accuracy: 70, loss: 45 },
    { epoch: 40, accuracy: 75, loss: 38 }
];

const mockEmails = [
    { id: 1, subject: "URGENT: Password Reset Required", from: "admin@paypal-support.com", type: "phishing" },
    { id: 2, subject: "Your invoice #99021 is attached", from: "billing@company.com", type: "safe" },
    { id: 3, subject: "Action Needed: Verify your account", from: "security@chase-bank-alert.net", type: "phishing" },
    { id: 4, subject: "Weekly team sync notes", from: "manager@internal.com", type: "safe" },
    { id: 5, subject: "You've won a $1,000 Walmart Gift Card!", from: "rewards@walmart-promo.com", type: "phishing" },
    { id: 6, subject: "Lunch at 12?", from: "colleague@internal.com", type: "safe" }
];

// Initial feature weights
const initialWeights = [
    { feature: "Suspicious Domain", weight: 0.85, change: "+0.02" },
    { feature: "Urgent Language", weight: 0.72, change: "+0.01" },
    { feature: "Attachment Count", weight: 0.45, change: "-0.01" },
    { feature: "Known Contact", weight: -0.60, change: "+0.03" },
    { feature: "URL Count", weight: 0.68, change: "+0.02" }
];

const MLTrainingModule = () => {
    const [isTraining, setIsTraining] = useState(false);
    const [epoch, setEpoch] = useState(40);
    const [chartData, setChartData] = useState(initialChartData);
    const [processedEmails, setProcessedEmails] = useState([]);
    const [currentWeights, setCurrentWeights] = useState(initialWeights);

    // Simulate training loop
    useEffect(() => {
        let interval;
        if (isTraining) {
            interval = setInterval(() => {
                // Advance epoch
                setEpoch(prev => {
                    const nextEpoch = prev + 1;

                    // Update chart every 5 epochs
                    if (nextEpoch % 5 === 0) {
                        setChartData(currentData => {
                            const lastData = currentData[currentData.length - 1];
                            // Simulate asymptotic accuracy improvement and loss reduction
                            const newAccuracy = Math.min(99.5, lastData.accuracy + (100 - lastData.accuracy) * 0.1 * Math.random());
                            const newLoss = Math.max(0.01, lastData.loss - lastData.loss * 0.1 * Math.random());

                            const newData = [...currentData, { epoch: nextEpoch, accuracy: newAccuracy, loss: newLoss }];
                            if (newData.length > 20) newData.shift(); // Keep chart from growing infinitely
                            return newData;
                        });

                        // Slightly jitter weights to simulate learning
                        setCurrentWeights(weights => weights.map(w => ({
                            ...w,
                            weight: Math.min(0.99, Math.max(-0.99, w.weight + (Math.random() * 0.04 - 0.02))),
                            change: (Math.random() > 0.5 ? '+' : '-') + (Math.random() * 0.03).toFixed(2)
                        })));
                    }
                    return nextEpoch;
                });

                // Process a random email
                const randomEmail = mockEmails[Math.floor(Math.random() * mockEmails.length)];
                // AI prediction logic simulation
                const isCorrect = Math.random() < 0.85; // 85% basic chance of being correct

                const newProcessed = {
                    ...randomEmail,
                    timestamp: new Date().toLocaleTimeString(),
                    predicted: isCorrect ? randomEmail.type : (randomEmail.type === 'phishing' ? 'safe' : 'phishing'),
                    confidence: (70 + Math.random() * 29).toFixed(1) + "%",
                    correct: isCorrect
                };

                setProcessedEmails(prev => [newProcessed, ...prev].slice(0, 5)); // Keep last 5

            }, 800); // Process every 800ms
        }
        return () => clearInterval(interval);
    }, [isTraining]);

    const resetModel = () => {
        setIsTraining(false);
        setEpoch(0);
        setChartData([{ epoch: 0, accuracy: 10, loss: 100 }]);
        setProcessedEmails([]);
        setCurrentWeights(initialWeights.map(w => ({ ...w, weight: w.weight * 0.5 }))); // Reset weights to be weaker
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-[#111] border border-[#333] rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                        <Cpu className={`w-8 h-8 ${isTraining ? 'text-[#00ff41] animate-pulse glow-icon-green' : 'text-gray-500'}`} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-wider text-white flex items-center gap-3">
                            NEURAL<span className="text-[#00ff41] neon-text-green">NET</span> TRAINING
                        </h1>
                        <p className="text-gray-400 text-sm mt-1 flex items-center gap-2">
                            <Activity className="w-4 h-4" /> Real-time continuous learning for phishing detection
                        </p>
                    </div>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={() => setIsTraining(!isTraining)}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold transition-all uppercase tracking-wider text-sm ${isTraining
                                ? 'bg-[#111] border border-yellow-500 text-yellow-500 hover:bg-yellow-500/10 shadow-[0_0_10px_rgba(234,179,8,0.2)]'
                                : 'bg-[#00ff41] text-black hover:bg-[#00cc33] shadow-[0_0_15px_rgba(0,255,65,0.4)]'
                            }`}
                    >
                        {isTraining ? <><Pause className="w-4 h-4" /> Pause Training</> : <><Play className="w-4 h-4" /> Start Execution</>}
                    </button>
                    <button
                        onClick={resetModel}
                        className="flex items-center gap-2 px-4 py-2.5 bg-[#111] border border-[#333] hover:border-[#555] text-gray-400 hover:text-white rounded-lg transition-colors"
                        title="Re-initialize Model Weights"
                    >
                        <RefreshCw className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column: Metrics & Architecture */}
                <div className="space-y-6 lg:col-span-1">
                    {/* Status Card */}
                    <div className="bg-[#111] border border-[#333] rounded-xl p-6 relative overflow-hidden group hover:border-[#444] transition-colors">
                        <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full blur-[60px] opacity-20 ${isTraining ? 'bg-[#00ff41]' : 'bg-gray-500'}`}></div>
                        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Database className="w-4 h-4" /> Model State
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <p className="text-gray-500 text-xs mb-1">Current Epoch</p>
                                <p className="text-3xl font-mono text-white font-bold">{epoch.toLocaleString()}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-gray-500 text-xs mb-1">Accuracy</p>
                                    <p className="text-xl font-mono text-[#00ff41] neon-text-green font-bold">
                                        {chartData[chartData.length - 1].accuracy.toFixed(2)}%
                                    </p>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-xs mb-1">Loss (MSE)</p>
                                    <p className="text-xl font-mono text-[#ff003c] neon-text-red font-bold">
                                        {chartData[chartData.length - 1].loss.toFixed(4)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feature Weights */}
                    <div className="bg-[#111] border border-[#333] rounded-xl p-6 flex flex-col h-[350px]">
                        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Layers className="w-4 h-4" /> Attention Weights
                        </h3>
                        <div className="flex-1 space-y-4 overflow-hidden">
                            {currentWeights.map((w, i) => (
                                <div key={i} className="mb-4">
                                    <div className="flex justify-between text-xs mb-1.5">
                                        <span className="text-gray-300">{w.feature}</span>
                                        <span className={`font-mono ${w.weight > 0 ? 'text-[#00ff41]' : 'text-[#ff003c]'}`}>
                                            {w.weight.toFixed(3)}
                                            <span className="text-gray-600 ml-2">({w.change})</span>
                                        </span>
                                    </div>
                                    <div className="w-full bg-[#222] h-1.5 rounded-full overflow-hidden flex items-center">
                                        <div
                                            className={`h-full ${w.weight > 0 ? 'bg-gradient-to-r from-green-900 to-[#00ff41]' : 'bg-gradient-to-r from-red-900 to-[#ff003c]'} transition-all duration-300`}
                                            style={{ width: `${Math.abs(w.weight) * 100}%`, marginLeft: w.weight < 0 ? 'auto' : '0' }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Chart & Data Feed */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Performance Chart */}
                    <div className="bg-[#111] border border-[#333] rounded-xl p-6 h-[320px]">
                        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Training Performance Curve</h3>
                        <div className="h-[230px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={chartData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                                    <XAxis dataKey="epoch" stroke="#555" tick={{ fill: '#555', fontSize: 12 }} />
                                    <YAxis yAxisId="left" stroke="#00ff41" tick={{ fill: '#00ff41', fontSize: 12 }} domain={[0, 100]} />
                                    <YAxis yAxisId="right" orientation="right" stroke="#ff003c" tick={{ fill: '#ff003c', fontSize: 12 }} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', color: '#fff' }}
                                        itemStyle={{ fontWeight: 'bold' }}
                                    />
                                    <Line yAxisId="left" type="monotone" dataKey="accuracy" stroke="#00ff41" strokeWidth={2} dot={false} name="Accuracy %" animationDuration={500} />
                                    <Line yAxisId="right" type="monotone" dataKey="loss" stroke="#ff003c" strokeWidth={2} dot={false} name="Loss" animationDuration={500} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Real-time Data Feed */}
                    <div className="bg-[#111] border border-[#333] rounded-xl overflow-hidden flex flex-col h-[320px]">
                        <div className="p-4 border-b border-[#333] bg-[#161616] flex justify-between items-center">
                            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                                <GitCommit className="w-4 h-4" /> Live Ingestion Feed
                            </h3>
                            {isTraining && (
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-ping"></span>
                                    <span className="text-xs text-[#00ff41] font-mono">Processing...</span>
                                </div>
                            )}
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                            {processedEmails.length === 0 && !isTraining && (
                                <div className="h-full flex items-center justify-center text-gray-600 font-mono text-sm border-2 border-dashed border-[#333] rounded-lg">
                                    AWAITING EXECUTION
                                </div>
                            )}

                            {processedEmails.map((email, i) => (
                                <div key={i} className="bg-[#1a1a1a] border border-[#333] rounded-lg p-3 flex items-center gap-4 animate-slide-in-right">
                                    <div className="w-16 text-center shrink-0">
                                        <span className="text-[10px] text-gray-500 font-mono block mb-1">{email.timestamp}</span>
                                        <span className="text-xs text-blue-400 font-mono font-bold">{email.confidence}</span>
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-gray-200 font-medium truncate">{email.subject}</p>
                                        <p className="text-xs text-gray-500 truncate">{email.from}</p>
                                    </div>

                                    <div className="shrink-0 flex items-center gap-3">
                                        <div className="flex flex-col items-end">
                                            <span className="text-[10px] text-gray-500 uppercase">Input</span>
                                            <span className={`text-xs font-bold uppercase ${email.type === 'phishing' ? 'text-red-400' : 'text-green-400'}`}>
                                                {email.type}
                                            </span>
                                        </div>
                                        <div className="w-px h-6 bg-[#444]"></div>
                                        <div className="flex flex-col items-start w-20">
                                            <span className="text-[10px] text-gray-500 uppercase">AI Output</span>
                                            <span className={`text-xs font-bold uppercase ${email.predicted === 'phishing' ? 'text-red-400' : 'text-green-400'}`}>
                                                {email.predicted}
                                            </span>
                                        </div>
                                        <div className="w-8 flex justify-center">
                                            {email.correct
                                                ? <CheckCircle className="w-5 h-5 text-[#00ff41]" />
                                                : <ShieldAlert className="w-5 h-5 text-yellow-500" />
                                            }
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .animate-slide-in-right {
                    animation: slideInRight 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
                }
                @keyframes slideInRight {
                    from { opacity: 0; transform: translateX(20px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: #111; 
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #333; 
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #555; 
                }
            `}} />
        </div>
    );
};

export default MLTrainingModule;
