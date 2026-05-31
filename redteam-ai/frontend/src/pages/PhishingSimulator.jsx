import React, { useState } from 'react';
import { Mail, Crosshair, CheckCircle, ShieldAlert, TriangleAlert } from 'lucide-react';

const scenarios = [
    {
        type: 'corporate',
        subject: "URGENT: Mandatory Security Update",
        sender: "IT-Support <admin@compnay-it.com>",
        body: [
            { text: "Dear Employee,", isFlag: false },
            { text: "Please click the link below to update your security settings before end of day, otherwise your account will be locked.", isFlag: true, flagDesc: "Urgency/Threat" },
            { text: "Update Now: ", isFlag: false },
            { text: "http://secure-login-portal-update.com", isFlag: true, flagDesc: "Suspicious Domain" }
        ]
    }
];

const PhishingSimulator = () => {
    const [activeScenario, setActiveScenario] = useState(scenarios[0]);
    const [selectedFlags, setSelectedFlags] = useState([]);
    const [isEvaluated, setIsEvaluated] = useState(false);

    const totalFlags = activeScenario.body.filter(p => p.isFlag).length;

    const toggleFlag = (index, isFlag) => {
        if (isEvaluated) return;

        if (selectedFlags.includes(index)) {
            setSelectedFlags(selectedFlags.filter(i => i !== index));
        } else {
            setSelectedFlags([...selectedFlags, index]);
        }
    };

    const evaluate = () => {
        setIsEvaluated(true);
    };

    const reset = () => {
        setSelectedFlags([]);
        setIsEvaluated(false);
    };

    const correctDetections = selectedFlags.filter(i => activeScenario.body[i].isFlag).length;
    const score = Math.round((correctDetections / totalFlags) * 100);

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-[#111] border border-[#333] rounded-lg">
                        <Mail className="text-white w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">Phishing Sandbox</h1>
                        <p className="text-gray-400 text-sm mt-1">Identify and flag social engineering attack vectors.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="text-center bg-[#111] border border-[#333] px-6 py-2 rounded-lg">
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Total Flags</p>
                        <p className="text-2xl font-bold text-[#00ff41] neon-text-green">{totalFlags}</p>
                    </div>
                    <div className="text-center bg-[#111] border border-[#333] px-6 py-2 rounded-lg">
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Identified</p>
                        <p className={`text-2xl font-bold ${selectedFlags.length > 0 ? 'text-yellow-500' : 'text-gray-500'}`}>
                            {selectedFlags.length}
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-[#e6e6e6] rounded-xl overflow-hidden shadow-2xl border border-[#333]">
                {/* Email Client Header styling */}
                <div className="bg-[#f0f0f0] border-b border-[#ccc] p-4 text-black">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="space-y-2 text-sm font-sans">
                        <div className="flex bg-white px-3 py-1.5 rounded border border-[#ddd]">
                            <span className="text-gray-500 w-16">From:</span>
                            <span className="font-semibold">{activeScenario.sender}</span>
                            {isEvaluated && <span className="ml-auto text-red-500 text-xs font-bold animate-pulse">MISSPELLED DOMAIN DETECTED</span>}
                        </div>
                        <div className="flex bg-white px-3 py-1.5 rounded border border-[#ddd]">
                            <span className="text-gray-500 w-16">Subject:</span>
                            <span className="font-semibold">{activeScenario.subject}</span>
                        </div>
                        <div className="flex bg-white px-3 py-1.5 rounded border border-[#ddd]">
                            <span className="text-gray-500 w-16">To:</span>
                            <span className="font-semibold">employee@company.com</span>
                        </div>
                    </div>
                </div>

                {/* Email Body */}
                <div className="bg-white p-8 text-black min-h-[300px] font-sans selection:bg-yellow-200">
                    <p className="mb-4 text-gray-700 italic text-sm border-b border-gray-200 pb-2">
                        Click on suspicious text or links to flag them.
                    </p>

                    <div className="space-y-4">
                        {activeScenario.body.map((part, index) => {
                            const isSelected = selectedFlags.includes(index);
                            const isMissed = isEvaluated && part.isFlag && !isSelected;
                            const isCorrect = isEvaluated && part.isFlag && isSelected;
                            const isFalsePositive = isEvaluated && !part.isFlag && isSelected;

                            let style = 'relative cursor-pointer transition-colors px-1 py-0.5 rounded group ';

                            if (!isEvaluated) {
                                style += isSelected ? 'bg-yellow-200 border-b-2 border-yellow-400' : 'hover:bg-gray-100';
                            } else {
                                if (isCorrect) style += 'bg-green-200 border-b-2 border-green-500 text-green-900 font-medium';
                                else if (isMissed) style += 'bg-red-200 border-b-2 border-red-500 text-red-900';
                                else if (isFalsePositive) style += 'bg-orange-200 border-b-2 border-orange-500 text-orange-900 line-through';
                            }

                            return (
                                <span
                                    key={index}
                                    onClick={() => toggleFlag(index, part.isFlag)}
                                    className={style}
                                    title={isEvaluated && part.isFlag ? part.flagDesc : ''}
                                >
                                    {part.text}
                                    {isEvaluated && part.isFlag && (
                                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none shadow-lg border border-gray-700">
                                            {part.flagDesc}
                                        </span>
                                    )}
                                </span>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-start mt-6">
                {!isEvaluated ? (
                    <button
                        onClick={evaluate}
                        disabled={selectedFlags.length === 0}
                        className={`flex items-center gap-2 px-8 py-3 rounded-lg font-bold transition-all uppercase tracking-widest ${selectedFlags.length > 0
                            ? 'bg-[#00ff41] text-black hover:bg-[#00cc33] shadow-[0_0_15px_rgba(0,255,65,0.4)]'
                            : 'bg-[#333] text-gray-500 cursor-not-allowed'
                            }`}
                    >
                        <Crosshair className="w-5 h-5" /> Run Diagnostics
                    </button>
                ) : (
                    <div className="flex-1 w-full bg-[#111] border border-[#333] rounded-xl p-6 relative overflow-hidden animate-fade-in">
                        <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] opacity-20 ${score === 100 ? 'bg-[#00ff41]' : score > 50 ? 'bg-yellow-500' : 'bg-[#ff003c]'}`}></div>

                        <div className="relative z-10">
                            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                                {score === 100 ? <CheckCircle className="text-[#00ff41]" /> : <TriangleAlert className="text-yellow-500" />}
                                Assessment Report
                            </h3>

                            <div className="flex gap-12 mt-4">
                                <div>
                                    <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Detection Score</p>
                                    <p className={`text-4xl font-bold ${score === 100 ? 'text-[#00ff41]' : score > 50 ? 'text-yellow-500' : 'text-[#ff003c]'}`}>{score}%</p>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">AI Feedback</p>
                                    <p className="text-sm text-gray-300 max-w-lg leading-relaxed">
                                        {score === 100
                                            ? "Excellent work. You successfully identified all malicious vectors including spelling discrepancies and manufactured urgency."
                                            : "You missed some subtle indicators. Always verify sender domains independently and be skeptical of links demanding immediate action."}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end">
                                <button onClick={reset} className="px-6 py-2 border border-[#333] text-gray-300 hover:text-white hover:bg-[#222] rounded-lg text-sm font-bold uppercase tracking-wider transition-colors">
                                    Reset Sandbox
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PhishingSimulator;
