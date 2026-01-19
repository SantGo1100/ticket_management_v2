import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CustomerSidebar } from '../../components/Sidebars';

// --- Customer Dashboard ---
// --- Customer Dashboard ---
export const CustomerDashboard: React.FC = () => {
    const navigate = useNavigate();
    const [tickets, setTickets] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [selectedTicket, setSelectedTicket] = React.useState<any>(null);

    React.useEffect(() => {
        const fetchTickets = async () => {
            const { data: { session } } = await import('../../src/lib/supabase').then(m => m.supabase.auth.getSession());
            const token = session?.access_token;

            if (token) {
                try {
                    const res = await fetch(`${import.meta.env.VITE_API_URL}/tickets/my`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    });
                    if (res.ok) {
                        const data = await res.json();
                        setTickets(data);
                    }
                } catch (err) {
                    console.error(err);
                }
            }
            setLoading(false);
        };
        fetchTickets();
    }, []);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'open': return 'bg-green-100 text-green-700';
            case 'in_progress': return 'bg-blue-100 text-blue-700';
            case 'resolved': return 'bg-slate-100 text-slate-600';
            default: return 'bg-gray-100 text-gray-600';
        }
    };

    return (
        <div className="flex h-screen overflow-hidden bg-[#f9fafb] dark:bg-[#0b111a] font-sans">
            <CustomerSidebar />
            <main className="flex-1 overflow-y-auto">
                <header className="h-16 px-8 flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10">
                    <h2 className="font-bold text-slate-900 dark:text-white text-lg tracking-tight">Dashboard</h2>
                    <div className="flex gap-4 items-center">
                        <div className="relative hidden md:block">
                            <span className="material-symbols-outlined absolute left-3 top-2 text-slate-400 text-[18px]">search</span>
                            <input
                                className="pl-9 pr-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border-none text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 w-64 transition-shadow"
                                placeholder="Search tickets..."
                            />
                        </div>
                        <button className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"><span className="material-symbols-outlined">notifications</span></button>
                    </div>
                </header>

                <div className="p-8 max-w-6xl mx-auto space-y-8">
                    <div className="flex items-end justify-between">
                        <div>
                            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-2">My Tickets</h1>
                            <p className="text-slate-500 text-lg">Here's an overview of your support requests.</p>
                        </div>
                        <button onClick={() => navigate('/customer/new-ticket')} className="bg-primary text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-md hover:bg-primary-dark transition-colors flex items-center gap-2">
                            <span className="material-symbols-outlined text-[18px]">add</span> New Ticket
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { label: 'Total Tickets', value: tickets.length, icon: 'confirmation_number', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
                            { label: 'Open', value: tickets.filter(t => t.status === 'open').length, icon: 'pending', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
                            { label: 'Resolved', value: tickets.filter(t => t.status === 'resolved').length, icon: 'check_circle', color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
                        ].map((stat, i) => (
                            <div key={i} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                                        <span className="material-symbols-outlined text-[24px]">{stat.icon}</span>
                                    </div>
                                    <span className="material-symbols-outlined text-slate-300">more_horiz</span>
                                </div>
                                <p className="text-3xl font-black text-slate-900 dark:text-white mb-1">{stat.value}</p>
                                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                            <h3 className="font-bold text-slate-900 dark:text-white">Recent Activity</h3>
                            <button className="text-sm font-bold text-primary hover:underline">View All</button>
                        </div>
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                            {loading ? (
                                <div className="p-8 text-center text-slate-500">Loading tickets...</div>
                            ) : tickets.length === 0 ? (
                                <div className="p-8 text-center text-slate-500">No tickets found. Create one to get started!</div>
                            ) : (
                                tickets.map((ticket, i) => (
                                    <div key={i} onClick={() => setSelectedTicket(ticket)} className="px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer flex items-center justify-between group transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                                                <span className="material-symbols-outlined">article</span>
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-primary transition-colors">{ticket.subject}</p>
                                                <p className="text-xs text-slate-500 font-medium">#{ticket.id} • {new Date(ticket.created_at).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide ${getStatusColor(ticket.status)} dark:bg-opacity-20`}>{ticket.status}</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* Ticket Details Modal */}
                {selectedTicket && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm" onClick={() => setSelectedTicket(null)}>
                        <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden" onClick={e => e.stopPropagation()}>
                            <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{selectedTicket.subject}</h3>
                                    <p className="text-sm text-slate-500 mt-1">Ticket #{selectedTicket.id}</p>
                                </div>
                                <button onClick={() => setSelectedTicket(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                                    <span className="material-symbols-outlined text-slate-400">close</span>
                                </button>
                            </div>
                            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Status</p>
                                        <span className={`inline-block px-2 py-1 rounded text-xs font-bold uppercase ${getStatusColor(selectedTicket.status)}`}>{selectedTicket.status}</span>
                                    </div>
                                    <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Priority</p>
                                        <p className="font-medium text-slate-700 dark:text-slate-300">{selectedTicket.priority}</p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-2">Description</p>
                                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{selectedTicket.description}</p>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-800">
                                    <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                                    Created on {new Date(selectedTicket.created_at).toLocaleString()}
                                </div>
                            </div>
                            <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
                                <button onClick={() => setSelectedTicket(null)} className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors">Close</button>
                                <button onClick={() => { /* Navigate to conversation */ setSelectedTicket(null); navigate('/customer/conversation'); }} className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-bold text-sm shadow-md transition-colors">View Conversation</button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

// --- New Ticket Form ---
export const CustomerNewTicket: React.FC = () => {
    const navigate = useNavigate();
    const [title, setTitle] = React.useState('');
    const [description, setDescription] = React.useState('');
    const [priority, setPriority] = React.useState('Low');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { data: { session } } = await import('../../src/lib/supabase').then(m => m.supabase.auth.getSession());
            const token = session?.access_token;

            if (!token) {
                alert('You must be logged in to create a ticket');
                navigate('/login');
                return;
            }

            const response = await fetch(`${import.meta.env.VITE_API_URL}/tickets`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    subject: title,
                    description,
                    priority
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to create ticket');
            }

            alert('Ticket created successfully!');
            navigate('/customer/dashboard');
        } catch (error: any) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen overflow-hidden bg-[#f9fafb] dark:bg-[#0b111a] font-sans">
            <CustomerSidebar />
            <main className="flex-1 overflow-y-auto">
                {/* Breadcrumb Header */}
                <header className="h-16 px-8 flex items-center border-b border-slate-200/60 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10">
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                        <span onClick={() => navigate('/customer/dashboard')} className="hover:text-primary cursor-pointer transition-colors">Tickets</span>
                        <span className="material-symbols-outlined text-[16px] text-slate-400">chevron_right</span>
                        <span className="text-slate-900 dark:text-white">New Ticket</span>
                    </div>
                    <div className="ml-auto flex gap-3">
                        <button className="size-8 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"><span className="material-symbols-outlined text-[20px]">search</span></button>
                        <button className="size-8 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"><span className="material-symbols-outlined text-[20px]">notifications</span></button>
                    </div>
                </header>

                <div className="max-w-7xl mx-auto p-8 lg:p-12">
                    <div className="mb-10 max-w-2xl">
                        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-3">How can we help you today?</h1>
                        <p className="text-slate-500 text-lg leading-relaxed">Please fill out the details below regarding your issue, and our support team will get back to you shortly.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Form Area */}
                        <div className="lg:col-span-2">
                            <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-800 p-8 space-y-8">

                                {/* Requester Name - Read only or prefilled? User is logged in so we know who they are. */}
                                {/* For now removing manual input as it's redundant/confusing if auth is working */}

                                {/* Ticket Title */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Ticket Title</label>
                                    <input
                                        type="text"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        className="w-full bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none placeholder-slate-400"
                                        placeholder="Briefly describe the issue"
                                        required
                                    />
                                </div>

                                {/* Grid: Topic & Priority */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Topic</label>
                                        <div className="relative">
                                            <select className="w-full bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none appearance-none cursor-pointer text-slate-700 dark:text-slate-200" required defaultValue="">
                                                <option value="" disabled>Select a category</option>
                                                <option value="Bug">Bug</option>
                                                <option value="Billing">Billing</option>
                                                <option value="Feature">Feature</option>
                                                <option value="Other">Other</option>
                                            </select>
                                            <span className="material-symbols-outlined absolute right-4 top-3.5 text-slate-400 pointer-events-none text-[20px]">expand_more</span>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Priority</label>
                                        <div className="relative">
                                            <select
                                                value={priority}
                                                onChange={(e) => setPriority(e.target.value)}
                                                className="w-full bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none appearance-none cursor-pointer text-slate-700 dark:text-slate-200" required>
                                                <option value="Low">Low</option>
                                                <option value="Normal">Normal</option>
                                                <option value="High">High</option>
                                                <option value="Critical">Critical</option>
                                            </select>
                                            <span className="material-symbols-outlined absolute right-4 top-3.5 text-slate-400 pointer-events-none text-[20px]">expand_more</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Description</label>
                                    <textarea
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        className="w-full bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none min-h-[160px] resize-y placeholder-slate-400"
                                        placeholder="Please provide as much detail as possible..."
                                        required
                                    ></textarea>
                                </div>

                                {/* Attachments */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Attachments</label>
                                    <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:border-primary/50 transition-all cursor-pointer group bg-slate-50/50 dark:bg-slate-800/20">
                                        <div className="size-12 rounded-full bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 group-hover:text-primary transition-all text-slate-400">
                                            <span className="material-symbols-outlined text-[24px]">cloud_upload</span>
                                        </div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">Click to upload or drag and drop</p>
                                        <p className="text-xs text-slate-400 mt-1">SVG, PNG, JPG or GIF (max. 10MB)</p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                                    <button type="button" onClick={() => navigate('/customer/dashboard')} className="text-sm font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 px-6 py-2.5 transition-colors">Discard</button>
                                    <button type="submit" disabled={loading} className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all active:scale-95 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                                        {loading ? 'Submitting...' : 'Submit Ticket'}
                                        <span className="material-symbols-outlined text-[18px]">send</span>
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Right Sidebar */}
                        <div className="space-y-6">
                            {/* Quick Help Widget */}
                            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-800 p-6">
                                <h3 className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-6 text-sm uppercase tracking-wide">
                                    <span className="material-symbols-outlined text-primary text-[20px]">quick_reference_all</span> Quick Help
                                </h3>
                                <div className="space-y-1">
                                    {[
                                        { title: "Reset your password", desc: "Detailed steps to recover your access via email.", icon: "lock_reset" },
                                        { title: "Billing & Charges", desc: "Understanding pro-rated charges and taxes.", icon: "receipt_long" },
                                        { title: "Enable 2FA", desc: "Secure your account with multi-factor authentication.", icon: "security" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-4 p-3 -mx-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 group cursor-pointer transition-colors">
                                            <div className="size-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center shrink-0 group-hover:bg-white dark:group-hover:bg-slate-700 group-hover:text-primary transition-colors shadow-sm">
                                                <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-700 dark:text-slate-200 group-hover:text-primary transition-colors">{item.title}</p>
                                                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 bg-blue-50 dark:bg-blue-900/10 p-4 rounded-xl flex gap-3 text-xs text-blue-700 dark:text-blue-300 leading-relaxed border border-blue-100 dark:border-blue-900/30">
                                    <span className="material-symbols-outlined text-[18px] shrink-0">lightbulb</span>
                                    <p><span className="font-bold">Pro Tip:</span> Search our Knowledge Base before submitting. Most issues are solved in 2 mins!</p>
                                </div>
                            </div>

                            {/* Status Card */}
                            <div className="bg-[#1e293b] text-white rounded-2xl shadow-lg p-6 relative overflow-hidden group">
                                <div className="relative z-10">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3">Support Team</p>
                                    <div className="flex items-center gap-2.5 mb-2">
                                        <span className="relative flex h-2.5 w-2.5">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                                        </span>
                                        <h3 className="font-bold text-lg">System Status</h3>
                                    </div>
                                    <p className="text-sm text-slate-300">Average response: <span className="font-bold text-white">4 hours</span></p>
                                </div>
                                <span className="material-symbols-outlined absolute -bottom-5 -right-5 text-[140px] text-white opacity-5 rotate-12 group-hover:scale-110 transition-transform duration-500">headset_mic</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

// --- Customer Conversation ---
export const CustomerConversation: React.FC = () => (
    <div className="flex h-screen overflow-hidden bg-[#f9fafb] dark:bg-[#0b111a] font-sans">
        <CustomerSidebar />
        <main className="flex-1 flex flex-col min-w-0">
            <header className="h-16 px-8 flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shrink-0 z-10">
                <div className="flex items-center gap-3">
                    <span className="p-1.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-lg">
                        <span className="material-symbols-outlined text-[20px]">timelapse</span>
                    </span>
                    <div>
                        <h2 className="font-bold text-slate-900 dark:text-white text-sm">Integration issue with API</h2>
                        <p className="text-xs text-slate-500 font-mono">#9402</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-[10px] font-bold rounded-full uppercase tracking-wide">In Progress</span>
                    <button className="material-symbols-outlined text-slate-400 hover:text-slate-600">more_vert</button>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
                <div className="max-w-3xl mx-auto space-y-8">
                    {/* User Message */}
                    <div className="flex flex-row-reverse gap-4 group">
                        <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-500 border-2 border-white dark:border-slate-800 shadow-sm">ME</div>
                        <div className="flex-1 text-right">
                            <div className="inline-block bg-primary text-white p-5 rounded-2xl rounded-tr-sm text-sm shadow-md shadow-primary/10 leading-relaxed text-left">
                                <p>Hi, I'm getting a 500 error when trying to POST to the /users endpoint. It seems intermittent. Can you check the logs?</p>
                            </div>
                            <p className="text-[10px] text-slate-400 mt-1 font-medium mr-1">10:23 AM</p>
                        </div>
                    </div>

                    {/* Support Message */}
                    <div className="flex gap-4 group">
                        <div className="size-10 rounded-full bg-slate-100 overflow-hidden border-2 border-white dark:border-slate-800 shadow-sm">
                            <img src="https://ui-avatars.com/api/?name=Sarah+Jenkins&background=random" alt="Support" />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-baseline gap-2 mb-1">
                                <span className="font-bold text-sm text-slate-900 dark:text-white">Sarah Jenkins</span>
                                <span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">Support Staff</span>
                            </div>
                            <div className="inline-block bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-5 rounded-2xl rounded-tl-sm text-sm shadow-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                <p>Hello! I'd be happy to help. Could you share the request body JSON you are using? Also, what timestamp did this occur?</p>
                            </div>
                            <p className="text-[10px] text-slate-400 mt-1 font-medium ml-1">10:45 AM</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-6 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
                <div className="max-w-3xl mx-auto border border-slate-200 dark:border-slate-700 rounded-xl flex flex-col shadow-sm focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-primary transition-all bg-white dark:bg-slate-800 overflow-hidden">
                    <textarea className="flex-1 p-4 text-sm border-none focus:ring-0 bg-transparent text-slate-900 dark:text-white min-h-[80px] placeholder-slate-400 resize-none" placeholder="Type your reply..."></textarea>
                    <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700/50">
                        <div className="flex gap-1">
                            <button className="p-2 text-slate-400 hover:text-primary rounded-lg hover:bg-white dark:hover:bg-slate-700 transition-colors"><span className="material-symbols-outlined text-[20px]">attach_file</span></button>
                            <button className="p-2 text-slate-400 hover:text-primary rounded-lg hover:bg-white dark:hover:bg-slate-700 transition-colors"><span className="material-symbols-outlined text-[20px]">image</span></button>
                        </div>
                        <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-bold text-sm transition-colors shadow-sm">Send Reply</button>
                    </div>
                </div>
            </div>
        </main>
    </div>
);