import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, User, Lock, Terminal } from 'lucide-react';

const Login = ({ setIsAuthenticated }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // Simulate login for now until backend is connected
        setTimeout(() => {
            if (email && password) {
                localStorage.setItem('token', 'simulated_jwt_token');
                localStorage.setItem('user', JSON.stringify({ name: 'Admin User', email }));
                setIsAuthenticated(true);
                navigate('/');
            } else {
                setError('Invalid credentials. Access denied.');
                setIsLoading(false);
            }
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex flex-col justify-center items-center p-4 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#ff003c] rounded-full blur-[150px] opacity-10"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#00ff41] rounded-full blur-[150px] opacity-10"></div>

            <div className="w-full max-w-md bg-[#111111]/80 backdrop-blur-xl rounded-xl border border-[#333333] shadow-2xl relative z-10 p-8">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-[#1a1a1a] rounded-full flex items-center justify-center border border-[#ff003c]/30 shadow-[0_0_15px_rgba(255,0,60,0.2)] mb-4">
                        <ShieldCheck className="text-[#ff003c] w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-white tracking-widest neon-text-red">REDTEAM AI</h2>
                    <p className="text-sm text-gray-500 mt-2 font-mono flex items-center gap-2">
                        <Terminal className="w-4 h-4" /> SECURE_LOGIN_PORTAL
                    </p>
                </div>

                {error && (
                    <div className="bg-[#ff003c]/10 border border-[#ff003c]/50 text-[#ff003c] px-4 py-3 rounded mb-6 text-sm flexitems-center gap-2">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-gray-400 text-xs font-bold mb-2 uppercase tracking-wide">
                            Operator Email
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <User className="h-5 w-5 text-gray-500" />
                            </div>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="bg-[#1a1a1a] border border-[#333333] text-white text-sm rounded-lg focus:ring-[#00ff41] focus:border-[#00ff41] block w-full pl-10 p-3 transition-colors duration-200"
                                placeholder="admin@redteam.local"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-gray-400 text-xs font-bold mb-2 uppercase tracking-wide">
                            Access Code
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-gray-500" />
                            </div>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="bg-[#1a1a1a] border border-[#333333] text-white text-sm rounded-lg focus:ring-[#00ff41] focus:border-[#00ff41] block w-full pl-10 p-3 transition-colors duration-200"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-black bg-[#00ff41] hover:bg-[#00cc33] hover:shadow-[0_0_15px_rgba(0,255,65,0.4)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00ff41] focus:ring-offset-[#111111] transition-all duration-200 uppercase tracking-widest ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
                    >
                        {isLoading ? 'Authenticating...' : 'Initiate Session'}
                    </button>
                </form>
            </div>

            <p className="text-gray-600 text-xs mt-8 font-mono">
                WARNING: UNAUTHORIZED ACCESS IS PROHIBITED
            </p>
        </div>
    );
};

export default Login;
