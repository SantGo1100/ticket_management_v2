import React, { useState, useMemo } from 'react';
import { AgentSidebar } from '../../components/Sidebars';
import { Ticket } from '../../types';

// Extended type for internal mock data
interface ExtendedTicket extends Ticket {
    queue: string;
    description: string;
    avatar: string;
    email: string;
    aiSentiment?: 'Positive' | 'Neutral' | 'Negative';
}

const INITIAL_TICKETS: ExtendedTicket[] = [
    { 
        id: 1209, 
        subject: "Login failure on production environment", 
        priority: "Critical", 
        customer: "Acme Corp", 
        time: "2h ago", 
        sla: "Breached", 
        slaTime: "-15m", 
        status: "Created", 
        queue: "my-open",
        description: "Users are reporting a 500 error when attempting to log in via SSO. This is affecting all users in the EU region.",
        avatar: "https://ui-avatars.com/api/?name=Acme+Corp&background=ef4444&color=fff",
        email: "admin@acme.com",
        channel: "Email",
        aiSentiment: "Negative"
    },
    { 
        id: 1215, 
        subject: "Billing inquiry for Q3 Invoice", 
        priority: "High", 
        customer: "TechStar Inc", 
        time: "4h ago", 
        sla: "2h left", 
        slaTime: "2:00:00", 
        status: "In Review", 
        queue: "my-open",
        description: "We noticed a discrepancy in the pro-rated charges for the new seats added last month. Can you please review?",
        avatar: "https://ui-avatars.com/api/?name=Tech+Star&background=f97316&color=fff",
        email: "billing@techstar.io",
        channel: "Call",
        aiSentiment: "Neutral"
    },
    { 
        id: 1198, 
        subject: "Feature Request: Dark mode for mobile app", 
        priority: "Normal", 
        customer: "Design Co.", 
        time: "1d ago", 
        sla: "2d left", 
        slaTime: "48:00:00", 
        status: "Created", 
        queue: "unassigned",
        description: "Our designers love the web dark mode. When can we expect this on iOS?",
        avatar: "https://ui-avatars.com/api/?name=Design+Co&background=3b82f6&color=fff",
        email: "alex@design.co",
        channel: "Slack",
        aiSentiment: "Positive"
    },
    { 
        id: 1201, 
        subject: "Integration error with Salesforce", 
        priority: "Normal", 
        customer: "SalesForce User", 
        time: "5h ago", 
        sla: "1d 4h left", 
        slaTime: "28:00:00", 
        status: "In Review", 
        queue: "pending",
        description: "API key seems to be invalid even though we just regenerated it.",
        avatar: "https://ui-avatars.com/api/?name=SF+User&background=8b5cf6&color=fff",
        email: "dev@salesforceuser.com",
        channel: "Email",
        aiSentiment: "Neutral"
    },
    { 
        id: 1180, 
        subject: "Typo in documentation page 4", 
        priority: "Low", 
        customer: "Internal", 
        time: "3d ago", 
        sla: "No SLA", 
        slaTime: "N/A", 
        status: "Completed", 
        queue: "my-open",
        description: "Found a small typo on the 'Getting Started' guide.",
        avatar: "https://ui-avatars.com/api/?name=Internal&background=64748b&color=fff",
        email: "qa@internal.com",
        channel: "Slack",
        aiSentiment: "Positive"
    },
    { 
        id: 1222, 
        subject: "New user provisioning failed", 
        priority: "High", 
        customer: "Global Logistics", 
        time: "10m ago", 
        sla: "3h 50m left", 
        slaTime: "3:50:00", 
        status: "Created", 
        queue: "unassigned",
        description: "Automated provisioning script failed for batch #9921.",
        avatar: "https://ui-avatars.com/api/?name=Global+Logistics&background=10b981&color=fff",
        email: "it@globallogistics.com",
        channel: "WhatsApp",
        aiSentiment: "Negative"
    }
];

// --- Sub-components ---

const PriorityBadge = ({ priority }: { priority: string }) => {
    const colors = {
        'Critical': 'text-red-700 bg-red-100 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-900',
        'High': 'text-orange-700 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200 dark:border-orange-900',
        'Normal': 'text-blue-700 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-900',
        'Low': 'text-slate-700 bg-slate-100 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700',
    }[priority] || 'text-slate-600 bg-slate-100';

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide border ${colors}`}>
            {priority}
        </span>
    );
};

const ChannelIcon = ({ channel }: { channel?: string }) => {
    const icons = {
        'Email': 'mail',
        'Slack': 'forum',
        'WhatsApp': 'chat',
        'Call': 'call'
    };
    const icon = icons[channel as keyof typeof icons] || 'mail';
    return <span className="material-symbols-outlined text-[16px] text-slate-400" title={`Source: ${channel}`}>{icon}</span>;
}

const TicketDetailPanel = ({ ticket, onClose, onUpdateStatus }: { ticket: ExtendedTicket | null, onClose: () => void, onUpdateStatus: (id: number, status: ExtendedTicket['status']) => void }) => {
    if (!ticket) return null;

    return (
        <>
            {/* Backdrop */}
            <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 transition-opacity" onClick={onClose}></div>
            
            {/* Slide-over Panel */}
            <div className="fixed inset-y-0 right-0 w-full md:w-[500px] bg-white dark:bg-slate-900 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out border-l border-slate-200 dark:border-slate-800 flex flex-col">
                
                {/* Header */}
                <div className="h-16 px-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0 bg-white dark:bg-slate-900">
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-mono text-slate-400">#{ticket.id}</span>
                        <PriorityBadge priority={ticket.priority} />
                        <ChannelIcon channel={ticket.channel} />
                    </div>
                    <div className="flex items-center gap-2">
                         <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                            <span className="material-symbols-outlined text-[20px]">open_in_new</span>
                        </button>
                        <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                            <span className="material-symbols-outlined text-[20px]">close</span>
                        </button>
                    </div>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    
                    {/* Scalability Feature: AI Summary */}
                    <div className="bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/30 rounded-xl p-4 relative overflow-hidden">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-purple-600 text-[18px]">auto_awesome</span>
                            <h3 className="text-xs font-bold text-purple-700 dark:text-purple-400 uppercase tracking-wide">AI Summary</h3>
                        </div>
                        <p className="text-sm text-purple-900 dark:text-purple-200 leading-relaxed">
                            Customer is experiencing a <span className="font-bold">blocker issue</span> related to login. Sentiment detected as <span className="font-bold capitalize">{ticket.aiSentiment}</span>. Recommended Action: Escalate to Level 2.
                        </p>
                    </div>

                    {/* Subject & Description */}
                    <div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 leading-snug">{ticket.subject}</h2>
                        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed border border-slate-100 dark:border-slate-800">
                            {ticket.description}
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl">
                            <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Status</label>
                            <select 
                                value={ticket.status}
                                onChange={(e) => onUpdateStatus(ticket.id, e.target.value as ExtendedTicket['status'])}
                                className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm font-medium focus:ring-2 focus:ring-primary text-slate-900 dark:text-white"
                            >
                                <option value="Created">Created</option>
                                <option value="In Review">In Review</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>
                        <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl">
                            <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Assignee</label>
                            <div className="flex items-center gap-2">
                                <div className="size-6 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-bold">ME</div>
                                <span className="text-sm font-medium text-slate-900 dark:text-white">Agent Smith</span>
                            </div>
                        </div>
                    </div>

                    {/* Customer Info */}
                    <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Requester</h3>
                        <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group">
                            <img src={ticket.avatar} alt={ticket.customer} className="size-10 rounded-full" />
                            <div>
                                <p className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-primary transition-colors">{ticket.customer}</p>
                                <p className="text-xs text-slate-500">{ticket.email}</p>
                            </div>
                            <span className="material-symbols-outlined ml-auto text-slate-300">chevron_right</span>
                        </div>
                    </div>

                    {/* SLA Timer */}
                    <div className={`p-4 rounded-xl border ${ticket.sla === 'Breached' ? 'bg-red-50 dark:bg-red-900/10 border-red-100 dark:border-red-900/30' : 'bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30'}`}>
                        <div className="flex items-center gap-2 mb-1">
                            <span className={`material-symbols-outlined text-[18px] ${ticket.sla === 'Breached' ? 'text-red-600' : 'text-blue-600'}`}>timer</span>
                            <span className={`text-sm font-bold ${ticket.sla === 'Breached' ? 'text-red-700 dark:text-red-400' : 'text-blue-700 dark:text-blue-400'}`}>
                                SLA: {ticket.sla}
                            </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 ml-6.5">
                            Target resolution in: <span className="font-mono font-medium">{ticket.slaTime}</span>
                        </p>
                    </div>

                </div>

                {/* Footer: Quick Reply */}
                <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                    <div className="relative">
                        <textarea 
                            className="w-full border border-slate-300 dark:border-slate-700 rounded-xl p-3 pr-12 text-sm focus:ring-2 focus:ring-primary focus:border-transparent bg-white dark:bg-slate-800 text-slate-900 dark:text-white min-h-[80px] resize-none shadow-sm"
                            placeholder="Type a quick internal note or reply..."
                        ></textarea>
                        <button className="absolute bottom-3 right-3 p-1.5 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors shadow-sm">
                            <span className="material-symbols-outlined text-[18px]">send</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};


// --- Main Dashboard Component ---

const AgentDashboard: React.FC = () => {
    const [tickets, setTickets] = useState<ExtendedTicket[]>(INITIAL_TICKETS);
    const [activeQueue, setActiveQueue] = useState('my-open');
    const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);

    const filteredTickets = useMemo(() => {
        return tickets.filter(ticket => {
            if (activeQueue === 'my-open') return ticket.queue === 'my-open' && ticket.status !== 'Completed';
            if (activeQueue === 'unassigned') return ticket.queue === 'unassigned';
            if (activeQueue === 'pending') return ticket.queue === 'pending';
            if (activeQueue === 'solved') return ticket.status === 'Completed';
            return true; // Default fallback
        });
    }, [tickets, activeQueue]);

    const handleUpdateStatus = (ticketId: number, newStatus: ExtendedTicket['status']) => {
        setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, status: newStatus } : t));
    };

    const selectedTicket = useMemo(() => tickets.find(t => t.id === selectedTicketId) || null, [tickets, selectedTicketId]);

    const queueCounts = useMemo(() => {
        return {
            'my-open': tickets.filter(t => t.queue === 'my-open' && t.status !== 'Completed').length,
            'unassigned': tickets.filter(t => t.queue === 'unassigned').length,
            'pending': tickets.filter(t => t.queue === 'pending').length,
            'solved': tickets.filter(t => t.status === 'Completed').length,
        }
    }, [tickets]);

    return (
        <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-sans">
            <AgentSidebar />
            
            <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
                {/* Top Header */}
                <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 shrink-0">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Operational Hub</h1>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="relative w-96 hidden md:block">
                            <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400">search</span>
                            <input 
                                type="text" 
                                placeholder="Search tickets, customers, or articles..." 
                                className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none dark:text-white transition-shadow"
                            />
                        </div>
                        <button className="relative p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                            <span className="material-symbols-outlined">notifications</span>
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                        </button>
                        <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-primary/20 flex items-center gap-2 transition-colors transform active:scale-95">
                            <span className="material-symbols-outlined text-[20px]">add</span>
                            New Ticket
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-[1600px] mx-auto">
                        
                        {/* Status Bar */}
                        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Good morning, Agent Smith</h2>
                                <p className="text-slate-500 text-sm">You have <span className="font-bold text-red-500">2 critical tickets</span> requiring immediate attention.</p>
                            </div>
                        </div>

                        {/* Main Grid Layout */}
                        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
                            
                            {/* Left Column: Queues */}
                            <div className="xl:col-span-1 space-y-6">
                                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden sticky top-0">
                                    <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
                                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Ticket Queues</h3>
                                    </div>
                                    <div className="p-2 space-y-1">
                                        {[
                                            { id: 'my-open', label: 'My Open Tickets', sub: 'Assigned to you', icon: 'inbox' },
                                            { id: 'unassigned', label: 'Unassigned', sub: 'Triage needed', icon: 'move_to_inbox' },
                                            { id: 'pending', label: 'Pending Reply', sub: 'Waiting on customer', icon: 'pending' },
                                            { id: 'solved', label: 'Recently Solved', sub: 'Past 24 hours', icon: 'check_circle' },
                                        ].map((queue) => (
                                            <button 
                                                key={queue.id}
                                                onClick={() => setActiveQueue(queue.id)}
                                                className={`w-full flex justify-between items-center px-4 py-3 rounded-lg text-sm transition-all duration-200 group ${
                                                    activeQueue === queue.id 
                                                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 ring-1 ring-blue-200 dark:ring-blue-800 shadow-sm' 
                                                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                                                }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className={`material-symbols-outlined text-[20px] ${activeQueue === queue.id ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200'}`}>{queue.icon}</span>
                                                    <div className="flex flex-col items-start">
                                                        <span className="font-semibold">{queue.label}</span>
                                                        <span className="text-[10px] opacity-70 font-medium">{queue.sub}</span>
                                                    </div>
                                                </div>
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                                    activeQueue === queue.id 
                                                    ? 'bg-blue-200 dark:bg-blue-800 text-blue-800 dark:text-white' 
                                                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 group-hover:bg-white dark:group-hover:bg-slate-600'
                                                }`}>
                                                    {queueCounts[queue.id as keyof typeof queueCounts]}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-gradient-to-br from-red-50 to-white dark:from-red-900/10 dark:to-slate-900 rounded-xl border border-red-100 dark:border-red-900/30 p-5 shadow-sm">
                                    <div className="flex items-center gap-2 mb-2 text-red-700 dark:text-red-400 font-bold">
                                        <span className="material-symbols-outlined">warning</span>
                                        <span>SLA Risk Alert</span>
                                    </div>
                                    <p className="text-sm text-red-600 dark:text-red-300/80 mb-3 leading-relaxed">
                                        <span className="font-bold">2 tickets</span> are approaching breach time in the next hour.
                                    </p>
                                    <button className="text-xs font-bold text-red-700 dark:text-red-400 hover:underline">View At-Risk Queue →</button>
                                </div>
                            </div>

                            {/* Center Column: Ticket List */}
                            <div className="xl:col-span-2">
                                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm min-h-[600px] flex flex-col">
                                    <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-white dark:bg-slate-900 rounded-t-xl sticky top-0 z-10">
                                        <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                            {activeQueue === 'my-open' ? 'My Open Tickets' : activeQueue === 'unassigned' ? 'Unassigned Queue' : activeQueue === 'pending' ? 'Pending Reply' : 'Solved Tickets'}
                                            <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded text-xs font-bold">{filteredTickets.length}</span>
                                        </h3>
                                        <div className="flex gap-2">
                                            <button className="p-1.5 text-slate-400 hover:text-primary rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"><span className="material-symbols-outlined text-[20px]">filter_list</span></button>
                                            <button className="p-1.5 text-slate-400 hover:text-primary rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"><span className="material-symbols-outlined text-[20px]">sort</span></button>
                                        </div>
                                    </div>
                                    
                                    <div className="divide-y divide-slate-100 dark:divide-slate-800 flex-1">
                                        {filteredTickets.length === 0 ? (
                                            <div className="flex flex-col items-center justify-center h-full p-12 text-center text-slate-400">
                                                <span className="material-symbols-outlined text-6xl mb-4 text-slate-200 dark:text-slate-700">inbox</span>
                                                <p className="font-medium">No tickets found in this queue.</p>
                                                <p className="text-sm mt-1">Great job! Check other queues for pending work.</p>
                                            </div>
                                        ) : (
                                            filteredTickets.map(ticket => (
                                                <div 
                                                    key={ticket.id} 
                                                    onClick={() => setSelectedTicketId(ticket.id)}
                                                    className={`group relative flex items-center gap-4 px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/80 cursor-pointer transition-all border-l-4 ${
                                                        selectedTicketId === ticket.id ? 'bg-blue-50/50 dark:bg-blue-900/10 border-primary' : 
                                                        ticket.status === 'Completed' ? 'border-green-500 bg-slate-50/50 dark:bg-slate-900/50 opacity-75' : 'border-transparent'
                                                    }`}
                                                >
                                                    {/* Avatar */}
                                                    <div className="shrink-0 relative">
                                                        <img src={ticket.avatar} alt={ticket.customer} className="size-10 rounded-full border border-slate-200 dark:border-slate-700" />
                                                        <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-800 rounded-full p-0.5 border border-slate-100 dark:border-slate-700 shadow-sm">
                                                            <ChannelIcon channel={ticket.channel} />
                                                        </div>
                                                    </div>

                                                    {/* Main Info */}
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex justify-between items-start mb-0.5">
                                                            <p className={`text-sm font-bold truncate pr-4 ${ticket.status === 'Completed' ? 'line-through text-slate-500' : 'text-slate-900 dark:text-white group-hover:text-primary transition-colors'}`}>
                                                                {ticket.subject}
                                                            </p>
                                                            <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">{ticket.time}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                                            <span className="font-medium text-slate-700 dark:text-slate-300">{ticket.customer}</span>
                                                            <span className="text-slate-300 dark:text-slate-700">•</span>
                                                            <span>#{ticket.id}</span>
                                                            {ticket.sla === 'Breached' && (
                                                                <>
                                                                    <span className="text-slate-300 dark:text-slate-700">•</span>
                                                                    <span className="text-red-600 font-bold flex items-center gap-1">
                                                                        <span className="material-symbols-outlined text-[12px]">warning</span> SLA Breached
                                                                    </span>
                                                                </>
                                                            )}
                                                            {/* AI Confidence Indicator for Unassigned */}
                                                            {ticket.queue === 'unassigned' && (
                                                                <>
                                                                    <span className="text-slate-300 dark:text-slate-700">•</span>
                                                                    <span className="text-purple-600 flex items-center gap-1" title="AI Confidence Score">
                                                                        <span className="material-symbols-outlined text-[12px]">auto_awesome</span> 98%
                                                                    </span>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {/* Priority Badge */}
                                                    <div className="shrink-0">
                                                        <PriorityBadge priority={ticket.priority} />
                                                    </div>
                                                    
                                                    {/* Arrow Indication */}
                                                    <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity -ml-2">
                                                        <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Widgets */}
                            <div className="xl:col-span-1 space-y-6">
                                {/* Performance */}
                                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 cursor-pointer hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-6 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-[16px]">bar_chart</span> Daily Stats
                                        </h3>
                                        <span className="material-symbols-outlined text-slate-300">open_in_new</span>
                                    </div>
                                    <div className="flex justify-between items-center mb-6">
                                        <div>
                                            <p className="text-xs text-slate-400 mb-1">Solved</p>
                                            <p className="text-3xl font-bold text-slate-900 dark:text-white">15</p>
                                        </div>
                                        <div className="w-px h-10 bg-slate-100 dark:bg-slate-800"></div>
                                        <div>
                                            <p className="text-xs text-slate-400 mb-1">Response Time</p>
                                            <p className="text-3xl font-bold text-slate-900 dark:text-white">12m</p>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex items-center gap-4 border border-slate-100 dark:border-slate-800">
                                        <div className="relative size-12 shrink-0 flex items-center justify-center">
                                            <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                                                <path className="text-slate-200 dark:text-slate-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                                                <path className="text-green-500" strokeDasharray="96, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                                            </svg>
                                            <span className="absolute text-[10px] font-bold text-slate-700 dark:text-slate-200">4.8</span>
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">CSAT Score</p>
                                            <p className="text-[10px] text-slate-500">Top 10% of agents</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Tasks */}
                                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-[16px]">checklist</span> Reminders
                                        </h3>
                                        <button className="text-xs font-bold text-primary hover:underline">Add</button>
                                    </div>
                                    <div className="space-y-4">
                                        {[
                                            "Follow up on #1102 refund",
                                            "Read new knowledge base article",
                                            "Submit vacation request"
                                        ].map((task, i) => (
                                            <div key={i} className="flex items-start gap-3 group cursor-pointer">
                                                <div className="mt-0.5 size-4 rounded border border-slate-300 dark:border-slate-600 group-hover:border-primary transition-colors flex items-center justify-center">
                                                    {i === 0 && <span className="material-symbols-outlined text-[10px] text-slate-400 group-hover:text-primary">check</span>}
                                                </div>
                                                <p className={`text-sm text-slate-600 dark:text-slate-300 leading-tight ${i === 0 ? 'line-through opacity-50' : ''}`}>{task}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Render the Slide-over Panel */}
                <TicketDetailPanel 
                    ticket={selectedTicket} 
                    onClose={() => setSelectedTicketId(null)} 
                    onUpdateStatus={handleUpdateStatus}
                />

            </main>
        </div>
    );
};

export default AgentDashboard;