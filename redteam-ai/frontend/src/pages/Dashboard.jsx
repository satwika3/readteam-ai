import React from 'react';
import { ShieldAlert, TrendingUp, Users, Activity, Target } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
    { name: 'Mon', risk: 65, awareness: 40 },
    { name: 'Tue', risk: 59, awareness: 45 },
    { name: 'Wed', risk: 80, awareness: 42 },
    { name: 'Thu', risk: 51, awareness: 55 },
    { name: 'Fri', risk: 45, awareness: 65 },
    { name: 'Sat', risk: 30, awareness: 75 },
    { name: 'Sun', risk: 25, awareness: 82 },
];

const StatCard = ({ title, value, subtext, icon: Icon, color = 'green' }) => {
    const isRed = color === 'red';
    return (
        <div className="bg-[#111111] border border-[#333333] rounded-xl p-6 relative overflow-hidden group hover:border-[#444] transition-colors">
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-[50px] opacity-20 ${isRed ? 'bg-[#ff003c]' : 'bg-[#00ff41]'}`}></div>
            <div className="flex justify-between items-start relative z-10">
                <div>
                    <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">{title}</p>
                    <h3 className={`text-4xl font-bold ${isRed ? 'text-[#ff003c] neon-text-red' : 'text-[#00ff41] neon-text-green'}`}>
                        {value}
                    </h3>
                    <p className="text-gray-500 text-xs mt-2 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> {subtext}
                    </p>
                </div>
                <div className={`p-3 rounded-lg bg-[#1a1a1a] border ${isRed ? 'border-[#ff003c]/20' : 'border-[#00ff41]/20'}`}>
                    <Icon className={`w-6 h-6 ${isRed ? 'text-[#ff003c]' : 'text-[#00ff41]'}`} />
                </div>
            </div>
        </div>
    );
};

const Dashboard = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-white">Command Center</h1>
                    <p className="text-gray-400 text-sm mt-1">Overview of organization security posture</p>
                </div>
                <div className="bg-[#1a1a1a] px-4 py-2 rounded-lg border border-[#333333] flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#00ff41]" />
                    <span className="text-sm font-mono text-[#00ff41]">Live Telemetry</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Overall Risk Score" value="A-" subtext="Decreased by 12% this week" icon={ShieldAlert} />
                <StatCard title="Awareness Level" value="82%" subtext="Increased by 5% this month" icon={Target} />
                <StatCard title="Active Simulations" value="14" subtext="3 Phishing, 11 Passwords" icon={Activity} />
                <StatCard title="Trained Users" value="248" subtext="98% completion rate" icon={Users} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Chart */}
                <div className="lg:col-span-2 bg-[#111111] border border-[#333333] rounded-xl p-6">
                    <h3 className="text-lg font-medium text-white mb-6">Threat vs Awareness Trend</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={mockData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ff003c" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#ff003c" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorAware" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#00ff41" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#00ff41" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                                <XAxis dataKey="name" stroke="#666" tick={{ fill: '#666' }} />
                                <YAxis stroke="#666" tick={{ fill: '#666' }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', borderRadius: '8px' }}
                                    itemStyle={{ fontWeight: 'bold' }}
                                />
                                <Area type="monotone" dataKey="risk" stroke="#ff003c" fillOpacity={1} fill="url(#colorRisk)" name="Risk Level" />
                                <Area type="monotone" dataKey="awareness" stroke="#00ff41" fillOpacity={1} fill="url(#colorAware)" name="Awareness Score" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-[#111111] border border-[#333333] rounded-xl p-6 flex flex-col">
                    <h3 className="text-lg font-medium text-white mb-6">Recent Detections</h3>
                    <div className="flex-1 space-y-4">
                        {[
                            { title: 'Failed Phishing Sim', user: 'jdoe@comp.com', time: '10m ago', type: 'danger' },
                            { title: 'Weak Password Detected', user: 'mkale@comp.com', time: '1h ago', type: 'warning' },
                            { title: 'Training Completed', user: 'asmith@comp.com', time: '2h ago', type: 'success' },
                            { title: 'Reported Phishing', user: 'bwayne@comp.com', time: '5h ago', type: 'success' },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-4 p-3 rounded-lg border border-[#222] bg-[#161616]">
                                <div className={`w-2 h-2 rounded-full ${item.type === 'danger' ? 'bg-[#ff003c] shadow-[0_0_5px_#ff003c]' :
                                        item.type === 'warning' ? 'bg-yellow-500 shadow-[0_0_5px_#eab308]' :
                                            'bg-[#00ff41] shadow-[0_0_5px_#00ff41]'
                                    }`}></div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-200 truncate">{item.title}</p>
                                    <p className="text-xs text-gray-500 truncate">{item.user}</p>
                                </div>
                                <span className="text-xs text-gray-600 font-mono">{item.time}</span>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-4 py-2 border border-[#333] rounded-lg text-xs font-medium text-gray-400 hover:text-white hover:bg-[#222] transition-colors uppercase tracking-wider">
                        View All Logs
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
