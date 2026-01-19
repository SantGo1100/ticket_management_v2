import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase'; // Using supabase directly for login or could use backend API. Backend has /login endpoint which returns role. Let's use Backend API for consistency with Plan.

const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    // We can use supabase.auth.signInWithPassword directly, the AuthContext listener will update state.
    // OR we can use the backend API. Ideally, frontend should use Supabase Auth directly for better UX (no double hop), 
    // but the backend logic is minimal. Let's use Supabase Client SDK directly as it's standard for Supabase apps.

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            return;
        }

        if (data.user) {
            // AuthContext will detect change and fetch role, but we need to wait/redirect
            // We can manually fetch role here to know where to redirect immediately, or let Route protection handle it.
            // Let's fetch role quickly to decide redirect
            const { data: profile } = await supabase.from('profiles').select('role').eq('id', data.user.id).single();
            if (profile?.role === 'assignee' || profile?.role === 'admin') {
                navigate('/assignee');
            } else {
                navigate('/requester');
            }
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Log In</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                <button type="submit" style={{ padding: '10px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Log In
                </button>
            </form>
            <p style={{ marginTop: '15px' }}>
                Don't have an account? <Link to="/signup">Sign Up</Link>
            </p>
            <p>
                <Link to="/">Back to Home</Link>
            </p>
        </div>
    );
};

export default LoginPage;
