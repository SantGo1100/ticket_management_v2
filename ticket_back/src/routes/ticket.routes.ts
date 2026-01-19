import { Router } from 'express';
import { verifyAuth, requireRole } from '../middlewares/auth.middleware';
import * as TicketController from '../controllers/ticket.controller';

const router = Router();

// Everyone authenticated can create tickets
router.post('/', verifyAuth, TicketController.createTicket);

// Requesters view their own
router.get('/my', verifyAuth, TicketController.getMyTickets);

// Assignees/Admins can view all (with filters)
router.get('/', verifyAuth, requireRole(['assignee', 'admin']), TicketController.getAllTickets);

// Assignees/Admins can view analytics
router.get('/analytics', verifyAuth, requireRole(['assignee', 'admin']), TicketController.getAnalytics);

// Assignees/Admins can update tickets
router.patch('/:id', verifyAuth, requireRole(['assignee', 'admin']), TicketController.updateTicket);

export default router;
