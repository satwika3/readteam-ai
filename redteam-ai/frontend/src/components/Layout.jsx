import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Shield, ShieldAlert, Key, Mail, GraduationCap, LogOut, Cpu } from 'lucide-react';

const Sidebar = ({ setIsAuthenticated }) => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setIsAuthenticated(false);
        navigate('/login');
    };

    const navItems = [
        { path: '/', label: 'Dashboard', icon: Shield },
        { path: '/password-simulator', label: 'Password Attack', icon: Key },
        { path: '/phishing-simulator', label: 'Phishing Sandbox', icon: Mail },
        { path: '/training', label: 'Awareness Training', icon: GraduationCap },
        { path: '/ai-training', label: 'AI Model Training', icon: Cpu },
    ];

    return (
        <div className="w-64 bg-[#111111] border-r border-[#333333] flex flex-col h-screen p-4">
            <div className="flex items-center gap-3 mb-10 mt-2 px-2">
                <ShieldAlert className="text-[#ff003c] w-8 h-8" />
                <h1 className="text-xl font-bold tracking-wider neon-text-red">REDTEAM AI</h1>
            </div>

            <nav className="flex-1 space-y-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 ${isActive
                                ? 'bg-[#1a1a1a] text-[#00ff41] border border-[#00ff41]/30 shadow-[0_0_10px_rgba(0,255,65,0.1)]'
                                : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
                                }`}
                        >
                            <Icon className={`w-5 h-5 ${isActive ? 'text-[#00ff41]' : ''}`} />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-[#ff003c] transition-colors mt-auto w-full text-left rounded-md hover:bg-[#1a1a1a]"
            >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Logout</span>
            </button>
        </div>
    );
};

const Layout = ({ setIsAuthenticated }) => {
    return (
        <div className="flex h-screen bg-[#0a0a0a] text-white">
            <Sidebar setIsAuthenticated={setIsAuthenticated} />
            <div className="flex-1 overflow-auto flex flex-col">
                <header className="h-16 border-b border-[#333333] flex items-center justify-between px-8 bg-[#111111]/80 backdrop-blur-sm sticky top-0 z-10">
                    <h2 className="text-lg font-semibold text-gray-300">Offensive Security Simulator</h2>
                    <div className="flex items-center gap-4">
                        <div className="w-3 h-3 rounded-full bg-[#00ff41] shadow-[0_0_8px_#00ff41] animate-pulse"></div>
                        <span className="text-sm text-gray-400">System Online</span>
                    </div>
                </header>
                <main className="flex-1 p-8 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
