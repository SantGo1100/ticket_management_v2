import React from 'react';
import { AgentSidebar } from '../../components/Sidebars';

const TicketDetails: React.FC = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
            <AgentSidebar />
            <main className="flex-1 flex flex-col min-w-0">
                <header className="h-16 bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 shrink-0">
                    <div className="flex flex-col">
                        <h1 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            #2934 <span className="text-slate-300 font-light">|</span> Billing inquiry - Unable to update card
                        </h1>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-0.5 rounded font-bold">Open</span>
                            <span>•</span>
                            <span className="text-orange-600 dark:text-orange-400 font-medium">High Priority</span>
                            <span>•</span>
                            <span>Via Email</span>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-slate-700 dark:text-slate-200">
                            Mark Solved
                        </button>
                    </div>
                </header>
                
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Customer Message */}
                    <div className="flex items-start gap-4 max-w-3xl">
                        <div className="size-10 rounded-full bg-slate-300 overflow-hidden">
                            <img src="https://picsum.photos/seed/alice/200" alt="Alice" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between mb-1 items-baseline">
                                <span className="text-sm font-semibold text-slate-900 dark:text-white">Alice Doe</span>
                                <span className="text-xs text-slate-400">10:23 AM</span>
                            </div>
                            <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-sm text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                <p>I can't seem to update my credit card info on the billing page. I keep getting a generic error message "Something went wrong". I've tried multiple browsers.</p>
                            </div>
                        </div>
                    </div>

                    {/* System Note */}
                    <div className="flex items-start gap-4">
                        <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 shrink-0">
                            <span className="material-symbols-outlined text-[20px]">smart_toy</span>
                        </div>
                        <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30 p-4 rounded-lg text-sm flex-1">
                            <p className="font-bold text-yellow-800 dark:text-yellow-500 mb-1 flex items-center gap-2">
                                <span className="material-symbols-outlined text-[16px]">warning</span>
                                System Internal Note
                            </p>
                            <p className="text-yellow-800 dark:text-yellow-600">Customer flagged as 'High Risk' due to 3 failed payment attempts. Check Gateway Logs #4492.</p>
                        </div>
                    </div>

                    {/* Agent Reply */}
                    <div className="flex flex-row-reverse items-start gap-4 max-w-3xl ml-auto">
                        <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs border border-primary/20">
                            You
                        </div>
                        <div className="flex flex-col items-end flex-1">
                            <div className="flex justify-between w-full flex-row-reverse mb-1 items-baseline">
                                <span className="text-sm font-semibold text-slate-900 dark:text-white">You</span>
                                <span className="text-xs text-slate-400">10:30 AM</span>
                            </div>
                            <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl text-sm text-slate-800 dark:text-slate-200 leading-relaxed w-full">
                                <p>Hi Alice, thanks for reaching out. I can help with that. Are you seeing a specific error code like "E-400" in the corner of the screen?</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reply Box */}
                <div className="p-4 bg-white dark:bg-surface-dark border-t border-slate-200 dark:border-slate-800 z-10">
                    <div className="max-w-5xl mx-auto border border-slate-300 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm focus-within:ring-2 focus-within:ring-primary transition-all">
                        <div className="flex items-center gap-2 p-2 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                            <button className="bg-primary text-white px-4 py-1.5 rounded text-xs font-bold hover:bg-primary-dark transition-colors">Public Reply</button>
                            <button className="text-xs px-4 py-1.5 font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors">Internal Note</button>
                        </div>
                        <textarea 
                            className="w-full border-none p-4 min-h-[100px] text-sm focus:ring-0 bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400" 
                            placeholder="Type your reply or use / for macros..."
                        ></textarea>
                        <div className="p-2 flex justify-between items-center bg-white dark:bg-slate-900">
                            <button className="flex items-center gap-2 text-purple-600 bg-purple-50 dark:bg-purple-900/20 px-3 py-1.5 rounded-full text-xs font-bold hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-colors">
                                <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
                                Suggest AI Response
                            </button>
                            <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg text-sm font-bold transition-colors shadow-md">
                                Send Reply
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            {/* Right Context Sidebar */}
            <aside className="w-80 shrink-0 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hidden xl:block overflow-y-auto">
                <div className="flex flex-col items-center text-center mb-8">
                    <div className="size-20 rounded-full bg-slate-200 overflow-hidden mb-4 ring-4 ring-slate-50 dark:ring-slate-800">
                        <img src="https://picsum.photos/seed/alice/200" alt="Alice" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Alice Doe</h3>
                    <p className="text-sm text-slate-500">VP of Sales, Acme Corp</p>
                    <div className="flex gap-2 mt-3">
                        <button className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-[18px]">mail</span>
                        </button>
                        <button className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-[18px]">call</span>
                        </button>
                    </div>
                </div>
                <div className="space-y-6">
                    <div className="p-3 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                            <p className="text-xs font-bold text-red-600 dark:text-red-400">Sentiment: Frustrated</p>
                            <span className="material-symbols-outlined text-red-500 text-[16px]">sentiment_dissatisfied</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-red-500 w-3/4"></div>
                        </div>
                    </div>
                    
                    <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Recent Tickets</h4>
                        <div className="p-2 -mx-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded cursor-pointer transition-colors group">
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary">#2841 Login Issues</p>
                            <p className="text-[10px] text-slate-400 mt-1">Resolved 2d ago</p>
                        </div>
                        <div className="p-2 -mx-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded cursor-pointer transition-colors group">
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary">#2510 Billing Update</p>
                            <p className="text-[10px] text-slate-400 mt-1">Closed 1mo ago</p>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    );
};

export default TicketDetails;