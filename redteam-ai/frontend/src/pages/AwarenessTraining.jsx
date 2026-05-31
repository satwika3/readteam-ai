import React, { useState } from 'react';
import { GraduationCap, Zap, Award, Target, ChevronRight } from 'lucide-react';

const questions = [
    {
        level: 1,
        q: "You receive a message from 'CEO@company-pay.com' asking for gift cards. What do you do?",
        options: ["Buy the cards", "Reply and ask if they are sure", "Report as phishing", "Ignore it"],
        correct: 2,
        explanation: "This is a classic 'CEO Fraud' / Business Email Compromise spear-phishing attack. The domain is likely spoofed."
    },
    {
        level: 2,
        q: "Why is 'P@ssw0rd123' a weak password despite having uppercase, lowercase, numbers, and symbols?",
        options: ["It lacks length", "It is a known dictionary pattern", "It has too many numbers", "It is not weak"],
        correct: 1,
        explanation: "While it meets complexity requirements, it uses a predictable substitution pattern (0 for o, @ for a) that cracking algorithms test immediately."
    },
    {
        level: 3,
        q: "An attacker plugs a rogue USB into an open port to execute a payload automatically. What is this attack called?",
        options: ["BadUSB", "Rubber Ducky", "Baiting", "Both A and B"],
        correct: 3,
        explanation: "BadUSB or Rubber Ducky attacks use microcontrollers disguised as USB drives to act as keyboards, instantly injecting malicious keystrokes."
    }
];

const AwarenessTraining = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);

    const question = questions[currentIndex];

    const handleSelect = (idx) => {
        if (showResult) return;
        setSelectedOption(idx);
        setShowResult(true);

        if (idx === question.correct) {
            setScore(s => s + 10 * question.level);
        }
    };

    const nextQuestion = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(c => c + 1);
            setSelectedOption(null);
            setShowResult(false);
        } else {
            // Completed wrapper
            setCurrentIndex(c => c + 1);
        }
    };

    if (currentIndex >= questions.length) {
        return (
            <div className="max-w-2xl mx-auto mt-20 text-center bg-[#111] border border-[#ff003c]/50 rounded-xl p-12 shadow-[0_0_30px_rgba(255,0,60,0.15)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#ff003c]/5 to-transparent"></div>
                <Award className="w-20 h-20 text-[#00ff41] mx-auto mb-6 inline-block" />
                <h2 className="text-3xl font-bold text-white mb-4">Training Sequence Complete</h2>
                <p className="text-gray-400 mb-8 font-mono">Awareness Level Increased.</p>
                <div className="inline-block bg-[#0a0a0a] border border-[#333] px-8 py-4 rounded-xl">
                    <p className="text-sm text-gray-500 uppercase tracking-widest font-bold mb-1">Final Score</p>
                    <p className="text-4xl font-bold text-[#00ff41] neon-text-green">{score} XP</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-[#111] border border-[#333] rounded-lg">
                        <GraduationCap className="text-white w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">Adaptive Awareness</h1>
                        <p className="text-gray-400 text-sm mt-1">Difficulty scales algorithmically based on performance.</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 bg-[#111] border border-[#333] px-4 py-2 rounded-lg">
                    <div className="flex space-x-1">
                        {questions.map((_, i) => (
                            <div key={i} className={`w-3 h-3 rounded-full ${i === currentIndex ? 'bg-[#00ff41] shadow-[0_0_5px_#00ff41] animate-pulse' : i < currentIndex ? 'bg-[#ff003c]' : 'bg-[#333]'}`}></div>
                        ))}
                    </div>
                    <div className="w-px h-6 bg-[#333] mx-2"></div>
                    <span className="text-xl font-bold text-[#00ff41] neon-text-green font-mono">{score} XP</span>
                </div>
            </div>

            <div className="bg-[#111] border border-[#333] rounded-xl overflow-hidden shadow-2xl">
                <div className="p-8">
                    <div className="flex items-center gap-2 mb-6">
                        <span className="text-xs font-bold text-white bg-[#ff003c] px-3 py-1 rounded uppercase tracking-wider shadow-[0_0_10px_rgba(255,0,60,0.5)]">
                            Threat Level {question.level}
                        </span>
                        <Zap className={`w-5 h-5 ${question.level > 1 ? 'text-yellow-500' : 'text-gray-600'}`} />
                    </div>

                    <h2 className="text-xl md:text-2xl text-white font-medium mb-8 leading-relaxed">
                        {question.q}
                    </h2>

                    <div className="space-y-4">
                        {question.options.map((opt, idx) => {
                            let btnStyle = "w-full text-left p-4 rounded-lg border transition-all duration-200 text-gray-300 font-medium  ";

                            if (!showResult) {
                                btnStyle += "border-[#444] bg-[#1a1a1a] hover:bg-[#222] hover:border-[#666]";
                            } else {
                                if (idx === question.correct) {
                                    btnStyle += "border-[#00ff41] bg-[#00ff41]/10 text-[#00ff41] shadow-[0_0_10px_rgba(0,255,65,0.2)]";
                                } else if (idx === selectedOption) {
                                    btnStyle += "border-[#ff003c] bg-[#ff003c]/10 text-[#ff003c] shadow-[0_0_10px_rgba(255,0,60,0.2)]";
                                } else {
                                    btnStyle += "border-[#333] bg-[#0a0a0a] opacity-50";
                                }
                            }

                            return (
                                <button
                                    key={idx}
                                    onClick={() => handleSelect(idx)}
                                    disabled={showResult}
                                    className={btnStyle}
                                >
                                    <span className="font-mono text-gray-500 mr-4 opacity-50">[{String.fromCharCode(65 + idx)}]</span>
                                    {opt}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {showResult && (
                    <div className="bg-[#1a1a1a] border-t border-[#333] p-6 animate-fade-in flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex-1">
                            <p className="text-sm text-gray-400 uppercase tracking-widest font-bold mb-2 flex items-center gap-2">
                                <Target className="w-4 h-4 text-blue-400" /> AI Diagnostic Profile
                            </p>
                            <p className="text-gray-300 leading-relaxed text-sm">
                                {question.explanation}
                            </p>
                        </div>
                        <button
                            onClick={nextQuestion}
                            className="whitespace-nowrap flex items-center gap-2 bg-white text-black px-6 py-3 rounded-lg font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors"
                        >
                            Next Module <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AwarenessTraining;
