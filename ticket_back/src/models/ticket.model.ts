export type TicketPriority = 'Critical' | 'High' | 'Normal' | 'Low';
export type TicketStatus = 'open' | 'in_progress' | 'pending' | 'resolved';
export type TicketChannel = 'Email' | 'Slack' | 'WhatsApp' | 'Call' | 'Web';

export interface Ticket {
    id: number; // BigInt returns as string in some drivers, but we treat as number for now or string if too large. JS supports 2^53.
    subject: string;
    description: string;
    priority: TicketPriority;
    status: TicketStatus;
    channel: TicketChannel;
    requester_id: string; // UUID
    assignee_id?: string | null; // UUID
    created_at: string;
    updated_at: string;
    resolved_at?: string | null;
    sla_deadline?: string | null;
}

export interface CreateTicketDTO {
    subject: string;
    description: string;
    priority: TicketPriority;
    channel?: TicketChannel;
}

export interface UpdateTicketDTO {
    status?: TicketStatus;
    priority?: TicketPriority;
    assignee_id?: string;
    description?: string;
}
