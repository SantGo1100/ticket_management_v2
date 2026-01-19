import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../src/context/AuthContext';

const NavItem = ({ to, icon, label, isBack = false }: { to: string; icon: string; label: string; isBack?: boolean }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    // Base classes
    let classes = "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ";

    // Active/Hover states based on context
    if (isBack) {
        classes += "text-primary bg-primary/5 mt-4 hover:bg-primary/10";
    } else if (isActive) {
        classes += "bg-slate-100 dark:bg-slate-800 text-primary font-bold shadow-sm";
    } else {
        classes += "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200 font-medium";
    }

    return (
        <Link to={to} className={classes}>
            <span className="material-symbols-outlined text-[20px]">{icon}</span>
            <span className="text-sm">{label}</span>
        </Link>
    );
};

const LogoutButton = () => {
    const { signOut } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut();
        navigate('/');
    };

    return (
        <button onClick={handleLogout} className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors mb-2 text-left">
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span className="text-sm font-medium">Log Out</span>
        </button>
    )
}

export const AgentSidebar = () => (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0 h-screen sticky top-0 border-r border-slate-800 font-sans">
        <div className="flex flex-col p-4">
            <div className="flex items-center gap-3 mb-8 px-2">
                <div className="bg-primary rounded-lg p-1.5 text-white">
                    <span className="material-symbols-outlined text-[24px]">support_agent</span>
                </div>
                <div className="flex flex-col">
                    <h1 className="text-white text-base font-bold leading-tight">HelpDesk Pro</h1>
                    <p className="text-slate-400 text-xs font-medium">Agent Workspace</p>
                </div>
            </div>
            <nav className="flex flex-col gap-1">
                <Link to="/agent/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 transition-colors text-slate-300 hover:text-white">
                    <span className="material-symbols-outlined text-[20px]">dashboard</span>
                    <span className="text-sm">Dashboard</span>
                </Link>
                <Link to="/agent/inbox" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 transition-colors text-slate-300 hover:text-white">
                    <span className="material-symbols-outlined text-[20px]">mail</span>
                    <span className="text-sm">Inbox</span>
                </Link>
                <Link to="/agent/analytics" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 transition-colors text-slate-300 hover:text-white">
                    <span className="material-symbols-outlined text-[20px]">monitoring</span>
                    <span className="text-sm">Analytics</span>
                </Link>
            </nav>
        </div>
        <div className="p-4 border-t border-slate-800">
            <LogoutButton />
            <div className="mt-2 flex items-center gap-3 px-3">
                <div className="relative">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 border border-slate-600" style={{ backgroundImage: `url("https://picsum.photos/100/100")` }}></div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-slate-900 rounded-full"></span>
                </div>
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-white">Agent Smith</span>
                    <span className="text-xs text-slate-500">Online</span>
                </div>
            </div>
        </div>
    </aside>
);

export const AdminSidebar = () => (
    <aside className="flex w-72 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shrink-0 h-screen sticky top-0 font-sans">
        <div className="flex h-full flex-col justify-between p-4">
            <div className="flex flex-col gap-8">
                <div className="flex items-center gap-3 px-2">
                    <div className="bg-primary/10 flex items-center justify-center rounded-xl size-10 shrink-0">
                        <span className="material-symbols-outlined text-primary text-2xl">grid_view</span>
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-slate-900 dark:text-white text-base font-bold leading-tight">Admin Console</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-xs font-normal">TicketManagement</p>
                    </div>
                </div>
                <nav className="flex flex-col gap-2">
                    <NavItem to="/admin/analytics" icon="dashboard" label="Dashboard" />
                    <NavItem to="/admin/users" icon="group" label="Users" />
                    <NavItem to="/admin/automation" icon="account_tree" label="Workflows" />
                    <NavItem to="/admin/sla" icon="timer" label="SLAs" />
                </nav>
            </div>
            <div className="border-t pt-4 mt-auto">
                <LogoutButton />
            </div>
        </div>
    </aside>
);

export const CustomerSidebar = () => (
    <aside className="w-64 flex-shrink-0 flex flex-col bg-surface-light dark:bg-[#111827] border-r border-slate-200 dark:border-slate-800 h-screen sticky top-0 font-sans z-20">
        {/* Brand Header */}
        <div className="h-16 flex items-center gap-2.5 px-6 border-b border-slate-100 dark:border-slate-800/50">
            <div className="bg-primary rounded-lg p-1.5 text-white shadow-sm shadow-primary/30">
                <span className="material-symbols-outlined text-[20px]">confirmation_number</span>
            </div>
            <h1 className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">TicketHub</h1>
        </div>

        {/* Primary Action */}
        <div className="p-5 pb-2">
            <Link to="/customer/new-ticket" className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-bold text-sm shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all active:scale-95 transform">
                <span className="material-symbols-outlined text-[20px]">add</span>
                New Ticket
            </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col px-3 gap-1 overflow-y-auto pt-2">
            <NavItem to="/customer/dashboard" icon="dashboard" label="Dashboard" />
            <NavItem to="/customer/conversation" icon="confirmation_number" label="My Tickets" />
            <NavItem to="#" icon="library_books" label="Knowledge Base" />

            <p className="px-3 mt-6 mb-2 text-[10px] font-bold uppercase text-slate-400 tracking-wider">Support</p>
            <NavItem to="#" icon="chat" label="Active Chats" />
            <NavItem to="#" icon="history" label="Past Issues" />
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
            <LogoutButton />
            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors group">
                <div className="size-9 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0">
                    <img src="https://ui-avatars.com/api/?name=Alex+Johnson&background=0EA5E9&color=fff" alt="Profile" />
                </div>
                <div className="flex flex-col overflow-hidden">
                    <span className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-primary transition-colors">Alex Johnson</span>
                    <span className="text-xs text-slate-500 font-medium truncate">Requester</span>
                </div>
                <span className="material-symbols-outlined text-slate-300 text-[18px] ml-auto group-hover:text-slate-500 transition-colors">settings</span>
            </div>
        </div>
    </aside>
);