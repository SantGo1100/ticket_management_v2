import { Request, Response } from 'express';
import { TicketService } from '../services/ticket.service';
import { AuthRequest } from '../middlewares/auth.middleware';

export const createTicket = async (req: AuthRequest, res: Response) => {
    try {
        const token = req.headers.authorization?.split(' ')[1] || '';
        const ticket = await TicketService.createTicket(req.user.id, req.body, token);
        res.status(201).json(ticket);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getMyTickets = async (req: AuthRequest, res: Response) => {
    try {
        const token = req.headers.authorization?.split(' ')[1] || '';
        const tickets = await TicketService.getUserTickets(req.user.id, token);
        res.json(tickets);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getAllTickets = async (req: AuthRequest, res: Response) => {
    try {
        const token = req.headers.authorization?.split(' ')[1] || '';
        const { status, assignee_id, unassigned } = req.query;
        const filters = {
            status: status as string,
            assignee_id: assignee_id as string,
            unassigned: unassigned === 'true'
        };
        const tickets = await TicketService.getAllTickets(filters, token);
        res.json(tickets);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const updateTicket = async (req: AuthRequest, res: Response) => {
    try {
        const token = req.headers.authorization?.split(' ')[1] || '';
        const { id } = req.params;
        const ticket = await TicketService.updateTicket(id, req.body, token);
        res.json(ticket);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getAnalytics = async (req: AuthRequest, res: Response) => {
    try {
        const token = req.headers.authorization?.split(' ')[1] || '';
        const stats = await TicketService.getAnalytics(token);
        res.json(stats);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
