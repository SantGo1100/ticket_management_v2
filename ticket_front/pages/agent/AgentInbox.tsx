import React, { useState } from 'react';
import { AgentSidebar } from '../../components/Sidebars';
import { Ticket } from '../../types';

const INBOX_TICKETS: Ticket[] = [
    { id: 1209, subject: "Login failure on production", priority: "Critical", customer: "Acme Corp", time: "10m ago", sla: "Breached", slaTime: "-15m", status: "Created" },
    { id: 1215, subject: "Billing inquiry for Q3", priority: "High", customer: "TechStar Inc", time: "45m ago", sla: "2h left", slaTime: "2:00:00", status: "In Review" },
    { id: 1201, subject: "Salesforce Integration", priority: "Normal", customer: "SalesForce User", time: "2h ago", sla: "1d 4h left", slaTime: "28:00:00", status: "In Review" },
];

const AgentInbox: React.FC = () => {
    const [selectedId, setSelectedId] = useState<number>(1209);
    const selectedTicket = INBOX_TICKETS.find(t => t.id === selectedId) || INBOX_TICKETS[0];

    return (
        <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
            <AgentSidebar />
            
            {/* List Pane */}
            <div className="w-80 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 z-10">
                <div className="h-16 px-4 flex items-center shrink-0 border-b border-slate-200 dark:border-slate-800">
                    <h2 className="font-bold text-lg text-slate-900 dark:text-white">Inbox</h2>
                </div>
                <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[18px]">search</span>
                        <input 
                            className="w-full h-9 pl-9 pr-4 rounded-lg bg-slate-100 dark:bg-slate-800 border-none text-sm text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary outline-none" 
                            placeholder="Search messages..." 
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {INBOX_TICKETS.map(t => (
                        <div 
                            key={t.id}
                            onClick={() => setSelectedId(t.id)}
                            className={`p-4 border-b border-slate-100 dark:border-slate-800 cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 ${selectedId === t.id ? 'bg-primary/5 dark:bg-primary/10 border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'}`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <span className={`font-bold text-sm truncate pr-2 ${selectedId === t.id ? 'text-primary' : 'text-slate-900 dark:text-slate-100'}`}>
                                    {t.customer}
                                </span>
                                <span className="text-[10px] text-slate-400 whitespace-nowrap">{t.time}</span>
                            </div>
                            <p className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate mb-1">{t.subject}</p>
                            <p className="text-[10px] text-slate-400 truncate">
                                Hello, I need urgent help with...
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Pane */}
            <main className="flex-1 flex flex-col min-w-0 bg-slate-50 dark:bg-[#0b111a]">
                <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 shrink-0">
                    <div>
                        <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            {selectedTicket.subject}
                            <span className="text-slate-300 font-light">|</span>
                            <span className="text-sm font-normal text-slate-500">#{selectedTicket.id}</span>
                        </h3>
                        <p className="text-xs text-primary font-medium mt-0.5">Via Email • {selectedTicket.customer}</p>
                    </div>
                    <div className="flex gap-2">
                         <button className="size-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                            <span className="material-symbols-outlined text-[20px]">info</span>
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Customer Bubble */}
                    <div className="flex items-start gap-4 max-w-3xl">
                        <div className="size-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">
                            {selectedTicket.customer.charAt(0)}
                        </div>
                        <div>
                             <div className="flex items-baseline gap-2 mb-1">
                                <span className="text-sm font-bold text-slate-900 dark:text-white">{selectedTicket.customer}</span>
                                <span className="text-[10px] text-slate-400">Today, 10:23 AM</span>
                            </div>
                            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-2xl rounded-tl-none shadow-sm text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                <p>I am experiencing the login failure we discussed earlier. It happens only on the production environment.</p>
                            </div>
                        </div>
                    </div>

                    {/* Agent Bubble */}
                    <div className="flex flex-row-reverse items-start gap-4 max-w-3xl ml-auto">
                        <div className="size-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs shrink-0">
                            Me
                        </div>
                        <div className="flex flex-col items-end">
                            <div className="flex items-baseline gap-2 mb-1">
                                <span className="text-sm font-bold text-slate-900 dark:text-white">Agent Smith</span>
                                <span className="text-[10px] text-slate-400">Today, 10:45 AM</span>
                            </div>
                            <div className="bg-primary/10 border border-primary/20 p-3 rounded-2xl rounded-tr-none text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                                <p>Thanks for the update. I'm looking into the logs now. Can you confirm your IP address?</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
                    <div className="max-w-4xl mx-auto border border-slate-300 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm focus-within:ring-2 focus-within:ring-primary transition-all bg-white dark:bg-slate-800">
                        <div className="flex items-center gap-2 p-2 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                            <button className="text-xs font-bold text-primary hover:bg-primary/10 px-3 py-1 rounded transition-colors">Reply</button>
                            <button className="text-xs font-bold text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 px-3 py-1 rounded transition-colors">Internal Note</button>
                        </div>
                        <textarea 
                            className="w-full border-none p-3 text-sm focus:ring-0 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 min-h-[80px]" 
                            placeholder="Write your reply..."
                        ></textarea>
                        <div className="p-2 flex justify-between items-center bg-white dark:bg-slate-800">
                            <div className="flex gap-2 text-slate-400">
                                <button className="hover:text-primary transition-colors"><span className="material-symbols-outlined text-[18px]">attach_file</span></button>
                                <button className="hover:text-primary transition-colors"><span className="material-symbols-outlined text-[18px]">sentiment_satisfied</span></button>
                            </div>
                            <button className="bg-primary hover:bg-primary-dark text-white px-4 py-1.5 rounded-lg text-sm font-bold transition-colors">
                                Send
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AgentInbox;