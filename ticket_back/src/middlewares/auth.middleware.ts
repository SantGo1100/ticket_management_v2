import { Request, Response, NextFunction } from 'express';
import { supabase } from '../lib/supabase';

// Extend Express Request to include user
export interface AuthRequest extends Request {
    user?: any;
}

export const verifyAuth = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Missing authentication token' });
    }

    try {
        const { data: { user }, error } = await supabase.auth.getUser(token);

        if (error || !user) {
            return res.status(401).json({ error: 'Invalid token' });
        }

        // Attach user to request
        req.user = user;
        next();
    } catch (err) {
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const requireRole = (allowedRoles: string[]) => {
    return async (req: AuthRequest, res: Response, next: NextFunction) => {
        if (!req.user) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        try {
            // Fetch user role from public.profiles
            const { data: profile, error } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', req.user.id)
                .single();

            if (error || !profile) {
                return res.status(403).json({ error: 'Access denied: Profile not found' });
            }

            if (!allowedRoles.includes(profile.role)) {
                return res.status(403).json({ error: `Access denied: Requires one of [${allowedRoles.join(', ')}] role` });
            }

            next();
        } catch (err) {
            return res.status(500).json({ error: 'Internal Server Error during role check' });
        }
    };
};
