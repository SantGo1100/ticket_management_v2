import { SupabaseHelper } from '../lib/supabase-helper';
import { CreateTicketDTO, Ticket, UpdateTicketDTO } from '../models/ticket.model';

export class TicketService {

    // Create a new ticket
    static async createTicket(userId: string, data: CreateTicketDTO, token: string): Promise<Ticket> {
        const supabase = SupabaseHelper.getClient(token);
        const { subject, description, priority, channel } = data;

        // Calculate SLA Deadline based on priority (Example logic)
        const now = new Date();
        let slaHours = 24; // Default Low/Normal
        if (priority === 'High') slaHours = 8;
        if (priority === 'Critical') slaHours = 2;
        const slaDeadline = new Date(now.getTime() + slaHours * 60 * 60 * 1000);

        const { data: ticket, error } = await supabase
            .from('tickets')
            .insert({
                requester_id: userId,
                subject,
                description,
                priority,
                channel: channel || 'Web',
                sla_deadline: slaDeadline.toISOString(),
                status: 'open'
            })
            .select('*')
            .single();

        if (error) throw new Error(error.message);
        return ticket;
    }

    // Get tickets for a specific requester
    static async getUserTickets(userId: string, token: string): Promise<Ticket[]> {
        const supabase = SupabaseHelper.getClient(token);
        const { data, error } = await supabase
            .from('tickets')
            .select('*')
            .eq('requester_id', userId)
            .order('created_at', { ascending: false });

        if (error) throw new Error(error.message);
        return data || [];
    }

    // Get all tickets (for assignees/admins) with optional filters
    static async getAllTickets(filters: { status?: string, assignee_id?: string, unassigned?: boolean } = {}, token: string): Promise<Ticket[]> {
        const supabase = SupabaseHelper.getClient(token);
        let query = supabase
            .from('tickets')
            .select('*')
            .order('created_at', { ascending: false });

        if (filters.status) {
            query = query.eq('status', filters.status);
        }

        if (filters.assignee_id) {
            query = query.eq('assignee_id', filters.assignee_id);
        } else if (filters.unassigned) {
            query = query.is('assignee_id', null);
        }

        const { data, error } = await query;
        if (error) throw new Error(error.message);
        return data || [];
    }

    // Update a ticket
    static async updateTicket(id: string, updates: UpdateTicketDTO, token: string): Promise<Ticket> {
        const supabase = SupabaseHelper.getClient(token);
        const { status } = updates;
        const patch: any = { ...updates, updated_at: new Date().toISOString() };

        if (status === 'resolved') {
            patch.resolved_at = new Date().toISOString();
        }

        const { data, error } = await supabase
            .from('tickets')
            .update(patch)
            .eq('id', id)
            .select('*')
            .single();

        if (error) throw new Error(error.message);
        return data;
    }

    // Get Ticket Analytics
    static async getAnalytics(token: string) {
        const supabase = SupabaseHelper.getClient(token);
        // Note: Supabase JS doesn't do complex aggregation easily without RPCs or raw SQL.
        // For now, we'll fetch basic counts. For production, create Postgres Views or RPCs.

        const { count: openCount } = await supabase.from('tickets').select('*', { count: 'exact', head: true }).eq('status', 'open');
        const { count: resolvedCount } = await supabase.from('tickets').select('*', { count: 'exact', head: true }).eq('status', 'resolved');
        const { count: criticalCount } = await supabase.from('tickets').select('*', { count: 'exact', head: true }).eq('priority', 'Critical');

        return {
            open_tickets: openCount || 0,
            resolved_tickets: resolvedCount || 0,
            critical_priority: criticalCount || 0
        };
    }
}
