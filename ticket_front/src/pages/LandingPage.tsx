import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LandingPage: React.FC = () => {
    const { user, role, loading } = useAuth();
    const navigate = useNavigate();



    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            fontFamily: 'Inter, sans-serif',
            textAlign: 'center',
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
        }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#333' }}>TicketV2</h1>
            <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '3rem' }}>
                Professional Support Ticketing System
            </p>

            <div style={{ display: 'flex', gap: '20px', flexDirection: 'column' }}>
                {user ? (
                    <div style={{ display: 'flex', gap: '20px', flexDirection: 'column', alignItems: 'center' }}>
                        <p style={{ fontSize: '1.1rem', color: '#444' }}>Welcome back, {user.email}</p>
                        <button
                            onClick={() => navigate(role === 'assignee' || role === 'admin' ? '/assignee' : '/requester')}
                            style={{
                                padding: '15px 40px',
                                background: '#10b981',
                                color: 'white',
                                border: 'none',
                                cursor: 'pointer',
                                borderRadius: '8px',
                                fontWeight: 'bold',
                                fontSize: '1rem'
                            }}>
                            Go to Dashboard
                        </button>
                    </div>
                ) : (
                    <>
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <Link
                                to="/signup?role=requester"
                                style={{
                                    padding: '15px 30px',
                                    background: '#007bff',
                                    color: 'white',
                                    textDecoration: 'none',
                                    borderRadius: '8px',
                                    fontWeight: 'bold'
                                }}>
                                Create Requester Account
                            </Link>
                            <Link
                                to="/signup?role=assignee"
                                style={{
                                    padding: '15px 30px',
                                    background: '#6c757d',
                                    color: 'white',
                                    textDecoration: 'none',
                                    borderRadius: '8px',
                                    fontWeight: 'bold'
                                }}>
                                Create Assignee Account
                            </Link>
                        </div>

                        <Link to="/login" style={{ color: '#007bff', marginTop: '20px', textDecoration: 'none' }}>
                            Already have an account? Log In
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
};

export default LandingPage;
