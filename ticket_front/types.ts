export interface Ticket {
    id: number;
    subject: string;
    priority: "Critical" | "High" | "Normal" | "Low";
    customer: string;
    time: string;
    sla: string;
    slaTime: string;
    status: "Created" | "In Review" | "Completed";
    channel?: "Email" | "Slack" | "WhatsApp" | "Call";
}

export interface User {
    name: string;
    email: string;
    role: string;
    status: "Active" | "Away" | "Inactive";
    team: string;
}

export interface Kpi {
    label: string;
    value: string;
    trend: string;
    icon: string;
}

export interface SlaRule {
    priority: string;
    response: string;
    resolution: string;
    coverage: string;
}