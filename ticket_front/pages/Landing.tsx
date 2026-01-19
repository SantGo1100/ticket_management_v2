import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
    const navigate = useNavigate();
    
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 flex flex-col">
            <header className="w-full bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="text-primary">
                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 48 48">
                                <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"></path>
                            </svg>
                        </div>
                        <h2 className="text-lg font-bold tracking-tight">HelpDesk Pro</h2>
                    </div>
                </div>
            </header>
            
            <main className="flex-1 max-w-7xl mx-auto px-6 py-20 flex flex-col items-center justify-center">
                <div className="text-center space-y-6 mb-16 animate-fade-in-up max-w-3xl">
                    <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white leading-tight">
                        Select Your Portal
                    </h1>
                    <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
                        Welcome to HelpDesk Pro. Please identify your role to access your dedicated workspace and tools.
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
                    {/* Requester Card */}
                    <div 
                        onClick={() => navigate('/customer/dashboard')}
                        className="group relative p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col items-center text-center"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                            <span className="material-symbols-outlined text-4xl">person</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">Requester</h3>
                        <p className="text-slate-500 mb-8 leading-relaxed">
                            Submit support tickets, track status in real-time, and browse self-help resources.
                        </p>
                        <button className="mt-auto w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                            Enter Portal
                        </button>
                    </div>

                    {/* Assignee Card */}
                    <div 
                        onClick={() => navigate('/agent/dashboard')}
                        className="group relative p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col items-center text-center"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                            <span className="material-symbols-outlined text-4xl">headset_mic</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">Assignee</h3>
                        <p className="text-slate-500 mb-8 leading-relaxed">
                            Manage queues, collaborate on resolutions, and ensure SLA compliance.
                        </p>
                        <button className="mt-auto w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                            Enter Workspace
                        </button>
                    </div>

                    {/* Admin Card */}
                    <div 
                        onClick={() => navigate('/admin/analytics')}
                        className="group relative p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col items-center text-center"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                            <span className="material-symbols-outlined text-4xl">shield_person</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">Admin</h3>
                        <p className="text-slate-500 mb-8 leading-relaxed">
                            Configure system workflows, manage user roles, and analyze performance data.
                        </p>
                        <button className="mt-auto w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold group-hover:bg-slate-700 group-hover:text-white dark:group-hover:bg-slate-600 transition-colors duration-300">
                            Admin Console
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LandingPage;