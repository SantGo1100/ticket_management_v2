import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';

const SignupPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const preselectedRole = searchParams.get('role') || 'requester';

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState(preselectedRole);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Using Backend API for Registration to ensure Profile is created with correct role transactionally (or close to it)
            const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, role })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Registration failed');
            }

            // Auto login on frontend logic is usually handled by Supabase if standard flows.
            // Since backend created the user, we might need to "Login" on the frontend to set the session.
            // Or wait for email confirmation? Supabase defaults to "Confirm Email".
            // If "Confirm Email" is off for dev, we can just login. 
            // Let's ask user to Login after signup for simplicity and security.

            navigate('/login');
            alert('Account created! Please log in.');

        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Create Account</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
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
                <div>
                    <label>Role</label>
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        style={{ width: '100%', padding: '8px' }}
                    >
                        <option value="requester">Requester</option>
                        <option value="assignee">Assignee</option>
                    </select>
                    <small style={{ color: '#666' }}>
                        {role === 'assignee' ? 'Access to ticket queues and management.' : 'Create and track your own tickets.'}
                    </small>
                </div>
                <button type="submit" disabled={loading} style={{ padding: '10px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    {loading ? 'Creating...' : 'Sign Up'}
                </button>
            </form>
            <p style={{ marginTop: '15px' }}>
                Already have an account? <Link to="/login">Log In</Link>
            </p>
            <p>
                <Link to="/">Back to Home</Link>
            </p>
        </div>
    );
};

export default SignupPage;
