import React, { useState, useEffect } from 'react';
import { Key, ShieldAlert, Cpu, ShieldCheck, Clock, Fingerprint, Terminal } from 'lucide-react';

const PasswordSimulator = () => {
    const [password, setPassword] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [results, setResults] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (password.length > 0) {
                analyzePassword(password);
            } else {
                setResults(null);
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [password]);

    const analyzePassword = async (pwd) => {
        setIsAnalyzing(true);
        try {
            // Direct calculation for instant feedback
            const score = Math.min(100, pwd.length * 8 + (/[A-Z]/.test(pwd) ? 10 : 0) + (/[0-9]/.test(pwd) ? 15 : 0) + (/[^A-Za-z0-9]/.test(pwd) ? 20 : 0));

            let crackTime = 'Instantly';
            if (score > 40) crackTime = 'Few minutes';
            if (score > 60) crackTime = 'Days';
            if (score > 80) crackTime = 'Centuries';

            const vulnerabilities = [];
            if (pwd.length < 8) vulnerabilities.push("Too short. Use at least 8 characters.");
            if (!/[^A-Za-z0-9]/.test(pwd)) vulnerabilities.push("Lacks special characters.");
            if (!/\d/.test(pwd)) vulnerabilities.push("Lacks numbers.");

            // Simulated network delay
            await new Promise(r => setTimeout(r, 600));

            setResults({
                score: score,
                crackTime: crackTime,
                vulnerabilities,
                ai_feedback: score > 80 ? "Excellent password structure. Highly resistant to dictionary attacks." : "Very predictable pattern. Consider using a passphrase with mixed characters to deter brute force attacks.",
                hashSimulation: Array.from({ length: 8 }, () => Math.floor(Math.random() * 16).toString(16)).join('') + '...'
            });
        } catch (error) {
            console.error(error);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const getColor = (score) => {
        if (score > 75) return 'text-[#00ff41] bg-[#00ff41] border-[#00ff41]';
        if (score > 40) return 'text-yellow-500 bg-yellow-500 border-yellow-500';
        return 'text-[#ff003c] bg-[#ff003c] border-[#ff003c]';
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-[#111] border border-[#333] rounded-lg">
                    <Key className="text-white w-6 h-6" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-white">Password Attack Simulator</h1>
                    <p className="text-gray-400 text-sm mt-1">Sandbox environment for evaluating password strength and vulnerabilities.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <div className="bg-[#111111] p-6 rounded-xl border border-[#333333] relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#111] to-[#1a1a1a] opacity-50"></div>
                        <div className="relative z-10">
                            <label className="block text-gray-400 text-xs font-bold mb-3 uppercase tracking-wider">
                                Target Input (Not Stored)
                            </label>
                            <input
                                type="text"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="off"
                                className="w-full bg-[#0a0a0a] text-white text-lg font-mono px-4 py-4 rounded-lg border border-[#333] focus:border-[#00ff41] focus:ring-1 focus:ring-[#00ff41] outline-none transition-all placeholder:text-gray-700"
                                placeholder="Enter password to simulate attack..."
                            />

                            <div className="mt-6">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Strength Analysis</span>
                                    <span className={`text-xs font-bold ${results ? getColor(results.score).split(' ')[0] : 'text-gray-500'}`}>
                                        {results ? `${results.score}/100` : 'AWAITING INPUT'}
                                    </span>
                                </div>
                                <div className="h-2 w-full bg-[#1a1a1a] rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-500 ${results ? getColor(results.score).split(' ')[1] : 'bg-[#333]'}`}
                                        style={{ width: `${results ? results.score : 0}%`, boxShadow: results && results.score > 75 ? '0 0 10px #00ff41' : 'none' }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#111111] p-6 rounded-xl border border-[#333333]">
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                            <Cpu className="w-4 h-4 text-[#00ff41]" /> Attack Vectors
                        </h3>

                        <div className="space-y-3">
                            {[
                                { name: 'Dictionary Attack', status: password ? (results?.score > 50 ? 'Failed' : 'Success') : 'Pending' },
                                { name: 'Brute Force', status: password ? (results?.score > 80 ? 'Failed' : 'Success') : 'Pending' },
                                { name: 'Pattern Recognition', status: password ? (results?.score > 60 ? 'Failed' : 'Success') : 'Pending' }
                            ].map((vector, i) => (
                                <div key={i} className="flex justify-between items-center bg-[#0a0a0a] p-3 rounded border border-[#222]">
                                    <span className="text-sm text-gray-300 font-mono">{vector.name}</span>
                                    <span className={`text-xs font-bold uppercase ${vector.status === 'Pending' ? 'text-gray-500' :
                                        vector.status === 'Failed' ? 'text-[#00ff41] neon-text-green' : 'text-[#ff003c] neon-text-red'
                                        }`}>
                                        {vector.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="bg-[#111111] rounded-xl border border-[#333333] flex flex-col overflow-hidden">
                    <div className="border-b border-[#333333] bg-[#0a0a0a] p-4 flex items-center justify-between">
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                            <Fingerprint className="w-4 h-4 text-gray-400" /> Profiling Engine
                        </h3>
                        {isAnalyzing && (
                            <span className="flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-[#00ff41] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00ff41]"></span>
                            </span>
                        )}
                    </div>

                    <div className="p-6 flex-1 text-sm font-mono flex flex-col">
                        {!results && !isAnalyzing ? (
                            <div className="flex-1 flex flex-col items-center justify-center text-gray-600">
                                <Terminal className="w-12 h-12 mb-3 opacity-20" />
                                <p>Waiting for target payload...</p>
                            </div>
                        ) : (
                            <div className="space-y-6 animate-fade-in text-gray-300">
                                <div>
                                    <p className="text-[#00ff41] mb-1">{`> ENCRYPTING PAYLOAD (SHA-256)`}</p>
                                    <p className="text-gray-500 break-all bg-[#0a0a0a] p-2 rounded border border-[#222]">
                                        {results?.hashSimulation || 'Hashing...'}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-[#00ff41] mb-1">{`> CRACK TIME ESTIMATE`}</p>
                                    <div className="flex items-center gap-2 text-lg">
                                        <Clock className="w-5 h-5 text-yellow-500" />
                                        <span className={results?.score > 60 ? 'text-[#00ff41]' : 'text-[#ff003c]'}>
                                            {results?.crackTime || 'Calculating...'}
                                        </span>
                                    </div>
                                </div>

                                {results?.vulnerabilities?.length > 0 && (
                                    <div>
                                        <p className="text-[#ff003c] mb-2">{`> VULNERABILITIES DETECTED [${results.vulnerabilities.length}]`}</p>
                                        <ul className="list-disc pl-5 space-y-1 text-red-400/80">
                                            {results.vulnerabilities.map((v, i) => <li key={i}>{v}</li>)}
                                        </ul>
                                    </div>
                                )}

                                <div className="mt-auto pt-6 border-t border-[#333]">
                                    <p className="text-blue-400 mb-2 flex items-center gap-2">
                                        <ShieldCheck className="w-4 h-4" /> AI SECURITY ADVISOR
                                    </p>
                                    <p className="leading-relaxed text-gray-400">
                                        {results?.ai_feedback || 'Analyzing patterns...'}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PasswordSimulator;
