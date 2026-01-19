import { Request, Response } from 'express';
import { supabase } from '../lib/supabase';

export const register = async (req: Request, res: Response) => {
    const { email, password, role } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    try {
        // 1. Sign up user
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
        });

        if (error) {
            return res.status(400).json({ error: error.message });
        }

        if (!data.user) {
            return res.status(500).json({ error: 'User creation failed' });
        }

        // 2. Update role if provided (default is 'requester')
        // Note: In a real prod app, you might restrict who can set 'assignee' role.
        if (role && ['requester', 'assignee'].includes(role)) {
            // Wait a brief moment for trigger to run? 
            // Actually, we can just upsert/update.
            const { error: profileError } = await supabase
                .from('profiles')
                .update({ role })
                .eq('id', data.user.id);

            if (profileError) {
                return res.status(500).json({ error: 'Failed to set user role' });
            }
        }

        res.status(201).json({
            message: 'User registered successfully',
            user: data.user,
            role: role || 'requester'
        });
    } catch (err) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            return res.status(401).json({ error: error.message });
        }

        // Fetch role to return to client
        const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', data.user.id)
            .single();

        res.status(200).json({
            message: 'Login successful',
            session: data.session,
            role: profile?.role
        });
    } catch (err) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
