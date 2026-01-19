import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './src/context/AuthContext';
import { ProtectedRoute } from './src/components/ProtectedRoute';

// Pages
import LandingPage from './src/pages/LandingPage';
import LoginPage from './src/pages/LoginPage';
import SignupPage from './src/pages/SignupPage';

// Placeholder Pages - Mapping old routes to new structure if possible, or using placeholders
// Assuming the user wants to use the 'AgentDashboard' for 'Assignee' and 'CustomerDashboard' for 'Requester'
// I will import them from where they seem to be.
import AgentDashboard from './pages/agent/AgentDashboard';
import { CustomerDashboard, CustomerNewTicket, CustomerConversation } from './pages/customer/CustomerViews';

// We need to ensure these components are robust enough to run, but for now we mount them behind auth.

const App: React.FC = () => {
    return (
        <AuthProvider>
            <HashRouter>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignupPage />} />

                    {/* Requester Routes (Protected) */}
                    <Route element={<ProtectedRoute allowedRoles={['requester']} />}>
                        <Route path="/requester" element={<Navigate to="/customer/dashboard" replace />} />
                        <Route path="/customer/dashboard" element={<CustomerDashboard />} />
                        <Route path="/customer/new-ticket" element={<CustomerNewTicket />} />
                        <Route path="/customer/conversation" element={<CustomerConversation />} />
                    </Route>

                    {/* Assignee Routes (Protected) */}
                    <Route element={<ProtectedRoute allowedRoles={['assignee', 'admin']} />}>
                        <Route path="/assignee" element={<AgentDashboard />} />
                        {/* Add other assignee sub-routes here */}
                    </Route>

                    {/* Catch all - redirect to home */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </HashRouter>
        </AuthProvider>
    );
};

export default App;