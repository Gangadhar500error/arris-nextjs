export interface Company {
    id: number;
    name: string;
    owner: string;
    status: 'Active' | 'Pending' | 'Suspended' | 'Inactive';
    revenue: string;
    joinedDate: string;
    logo?: string;
}

export interface Project {
    id: number;
    companyId: number;
    clientId: number;
    name: string;
    location: string;
    status: 'In Progress' | 'Planning' | 'Completed' | 'On Hold';
    progress: number;
    startDate: string;
    endDate: string;
    budget: string;
}

export interface Client {
    id: number;
    companyId: number;
    name: string;
    email: string;
    phone: string;
    status: 'Active' | 'Inactive' | 'Pending';
    location: string;
}

export interface Vendor {
    id: number;
    companyId: number;
    name: string;
    email: string;
    phone: string;
    status: 'Active' | 'Inactive' | 'Verified';
}

export interface Material {
    id: number;
    companyId: number;
    vendorId: number;
    name: string;
    category: string;
    sku: string;
    stock: string;
    status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface User {
    id: number;
    companyId: number;
    name: string;
    email: string;
    role: string;
    status: 'Active' | 'Inactive' | 'Pending';
    joined: string;
}

export interface Document {
    id: number;
    name: string;
    type: string;
    size: string;
    date: string;
    status: 'Final' | 'Draft' | 'Archived';
}

export interface Activity {
    id: number;
    type: 'Update' | 'Alert' | 'Milestone' | 'Log';
    title: string;
    description: string;
    timestamp: string;
    user: string;
}

export interface ProjectTask {
    id: number;
    projectId: number;
    name: string;
    status: 'Completed' | 'In Progress' | 'Pending' | 'Delayed';
    dueDate: string;
    assignee: string;
}

export interface Subscription {
    id: number;
    companyId: number;
    plan: 'Premium' | 'Enterprise' | 'Professional';
    amount: string;
    billingCycle: 'Monthly' | 'Annual';
    status: 'Active' | 'Expiring' | 'Past Due';
    nextInvoice: string;
}

export interface Invoice {
    id: number;
    companyId: number;
    projectId: number;
    amount: string;
    date: string;
    dueDate: string;
    status: 'Paid' | 'Unpaid' | 'Overdue';
    category: 'Materials' | 'Labor' | 'Equipment' | 'Consultancy';
}

export interface Transaction {
    id: number;
    invoiceId?: number;
    amount: string;
    type: 'Credit' | 'Debit';
    method: 'ACH' | 'Wire' | 'Card';
    date: string;
    description: string;
    status: 'Settled' | 'Processing' | 'Failed';
}

export interface Report {
    id: number;
    title: string;
    type: 'Financial' | 'Safety' | 'Progress' | 'Audit';
    format: 'PDF' | 'XLSX' | 'CSV';
    size: string;
    generatedAt: string;
    status: 'Ready' | 'Processing' | 'Failed';
}

export interface SupportTicket {
    id: number;
    subject: string;
    priority: 'Low' | 'Medium' | 'High' | 'Urgent';
    status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
    category: 'Technical' | 'Billing' | 'Access' | 'Feature Request';
    createdAt: string;
    lastUpdate: string;
}

export interface Notification {
    id: number;
    title: string;
    message: string;
    time: string;
    read: boolean;
    type: 'Info' | 'Success' | 'Warning' | 'Error';
    category: 'Project' | 'Finance' | 'User' | 'System';
}

export interface Integration {
    id: number;
    name: string;
    category: 'Cloud Storage' | 'ERP' | 'Communication' | 'Accounting';
    description: string;
    connected: boolean;
    logo: string;
}

export interface SecurityLog {
    id: number;
    event: string;
    user: string;
    ip: string;
    location: string;
    time: string;
    status: 'Success' | 'Failure' | 'Warning';
}

export const companies: Company[] = [
    { id: 1, name: 'Skyline Builders', owner: 'John Doe', status: 'Active', revenue: '₹12.4M', joinedDate: 'Jan 2022' },
    { id: 2, name: 'Urban Flux Co.', owner: 'Sarah Smith', status: 'Active', revenue: '₹8.2M', joinedDate: 'Mar 2022' },
    { id: 3, name: 'Ironwood Const.', owner: 'Mike Ross', status: 'Pending', revenue: '₹5.1M', joinedDate: 'Jun 2023' },
    { id: 4, name: 'Summit Group', owner: 'Emma Wilson', status: 'Active', revenue: '₹24.0M', joinedDate: 'Nov 2021' },
    { id: 5, name: 'Apex Structures', owner: 'Chris Brown', status: 'Suspended', revenue: '₹3.5M', joinedDate: 'Aug 2023' },
];

export const projects: Project[] = [
    { id: 1, companyId: 1, clientId: 1, name: 'Grand Skyline Tower', location: 'New York, NY', status: 'In Progress', progress: 65, startDate: 'Jan 12, 2024', endDate: 'Oct 30, 2025', budget: '₹4.5M' },
    { id: 2, companyId: 2, clientId: 2, name: 'Eco Residential Complex', location: 'Austin, TX', status: 'Planning', progress: 15, startDate: 'Feb 05, 2024', endDate: 'Dec 20, 2026', budget: '₹12M' },
    { id: 3, companyId: 3, clientId: 3, name: 'Metropolis Bridge', location: 'Chicago, IL', status: 'In Progress', progress: 42, startDate: 'Mar 20, 2024', endDate: 'Aug 15, 2027', budget: '₹85M' },
    { id: 4, companyId: 4, clientId: 4, name: 'Sunset Mall Renovation', location: 'Miami, FL', status: 'Completed', progress: 100, startDate: 'Nov 2022', endDate: 'Dec 2023', budget: '₹2.1M' },
    { id: 5, companyId: 1, clientId: 5, name: 'Skyline Office Suites', location: 'Seattle, WA', status: 'In Progress', progress: 30, startDate: 'May 01, 2024', endDate: 'Jun 15, 2025', budget: '₹1.8M' },
];

export const clients: Client[] = [
    { id: 1, companyId: 1, name: 'Global Invest Ltd', email: 'contact@globalinvest.com', phone: '+1 212-987-1234', status: 'Active', location: 'New York, NY' },
    { id: 2, companyId: 2, name: 'Sustainability First', email: 'info@sustain.org', phone: '+1 512-444-5566', status: 'Active', location: 'Austin, TX' },
    { id: 3, companyId: 3, name: 'City Council', email: 'infrastructure@city.gov', phone: '+1 312-000-1111', status: 'Active', location: 'Chicago, IL' },
    { id: 4, companyId: 4, name: 'Retail Assets Corp', email: 'management@retailassets.com', phone: '+1 305-222-3333', status: 'Active', location: 'Miami, FL' },
    { id: 5, companyId: 1, name: 'Pacific Northwest Group', email: 'ops@pnwgroup.com', phone: '+1 206-555-1212', status: 'Active', location: 'Seattle, WA' },
];

export const vendors: Vendor[] = [
    { id: 1, companyId: 1, name: 'Steel Core Inc.', email: 'sales@steelcore.com', phone: '+1 800-STEEL-01', status: 'Verified' },
    { id: 2, companyId: 2, name: 'EcoConcrete Solutions', email: 'orders@ecoconcrete.com', phone: '+1 888-BUILD-ECO', status: 'Verified' },
    { id: 3, companyId: 1, name: 'Rapid Glass & Glazing', email: 'glass@rapid.com', phone: '+1 877-GLASS-00', status: 'Active' },
];

export const materials: Material[] = [
    { id: 1, companyId: 1, vendorId: 1, name: 'Reinforced Steel Bars', category: 'Structural', sku: 'ST-REBAR-12MM', stock: '2,500 kg', status: 'In Stock' },
    { id: 2, companyId: 2, vendorId: 2, name: 'Low-Carbon Cement', category: 'Foundation', sku: 'CEM-ECO-01', stock: '500 bags', status: 'In Stock' },
    { id: 3, companyId: 1, vendorId: 1, name: 'Structural H-Beams', category: 'Structural', sku: 'ST-HBEAM-200', stock: '45 units', status: 'Low Stock' },
];

export const users: User[] = [
    { id: 1, companyId: 1, name: 'John Smith', email: 'john@atlas.com', role: 'Company Admin', status: 'Active', joined: 'Mar 2024' },
    { id: 2, companyId: 2, name: 'Sarah Lee', email: 'sarah@buildright.com', role: 'Company Admin', status: 'Active', joined: 'Feb 2024' },
    { id: 3, companyId: 1, name: 'David Kim', email: 'david@atlas.com', role: 'Project Manager', status: 'Inactive', joined: 'May 2024' },
];

export const documents: Document[] = [
    { id: 1, name: 'Structural Blueprints V2', type: 'PDF', size: '25.4 MB', date: 'Feb 12, 2024', status: 'Final' },
    { id: 2, name: 'Site Safety Protocol', type: 'DOCX', size: '1.2 MB', date: 'Jan 05, 2024', status: 'Final' },
    { id: 3, name: 'Material Quality Report', type: 'PDF', size: '4.8 MB', date: 'Mar 01, 2024', status: 'Draft' },
    { id: 4, name: 'Permit #A-4250-X', type: 'LINK', size: '-', date: 'Dec 20, 2023', status: 'Final' },
];

export const activities: Activity[] = [
    { id: 1, type: 'Milestone', title: 'Foundation Completed', description: 'Concrete pour for Level B2 finished ahead of schedule.', timestamp: '2h ago', user: 'David Kim' },
    { id: 2, type: 'Update', title: 'Budget Reallocation', description: 'Moved $45k from Landscaping to structural reinforcement.', timestamp: '5h ago', user: 'Sarah Lee' },
    { id: 3, type: 'Alert', title: 'Safety Inspection Held', description: 'Zero violations found during routine site audit.', timestamp: '1d ago', user: 'System' },
    { id: 4, type: 'Log', title: 'New Permit Uploaded', description: 'Civil Aviation permit for crane operations added.', timestamp: '2d ago', user: 'Emma Wilson' },
];

export const projectTasks: ProjectTask[] = [
    { id: 1, projectId: 1, name: 'Site Excavation', status: 'Completed', dueDate: 'Feb 15, 2024', assignee: 'John Smith' },
    { id: 2, projectId: 1, name: 'Foundation Reinforcement', status: 'In Progress', dueDate: 'May 20, 2024', assignee: 'David Kim' },
    { id: 3, projectId: 1, name: 'MEP Rough-in', status: 'Pending', dueDate: 'Aug 10, 2024', assignee: 'Sarah Lee' },
    { id: 4, projectId: 2, name: 'Design Phase Approval', status: 'Completed', dueDate: 'Mar 01, 2024', assignee: 'Emma Wilson' },
];

export const subscriptions: Subscription[] = [
    { id: 1, companyId: 1, plan: 'Enterprise', amount: '₹1,200', billingCycle: 'Annual', status: 'Active', nextInvoice: 'Jan 12, 2025' },
    { id: 2, companyId: 2, plan: 'Professional', amount: '₹450', billingCycle: 'Monthly', status: 'Active', nextInvoice: 'Apr 05, 2024' },
    { id: 3, companyId: 3, plan: 'Professional', amount: '₹450', billingCycle: 'Monthly', status: 'Past Due', nextInvoice: 'Mar 15, 2024' },
];

export const invoices: Invoice[] = [
    { id: 1, companyId: 1, projectId: 1, amount: '₹42,500', date: 'Mar 10, 2024', dueDate: 'Apr 10, 2024', status: 'Paid', category: 'Materials' },
    { id: 2, companyId: 1, projectId: 5, amount: '₹12,000', date: 'Mar 12, 2024', dueDate: 'Apr 12, 2024', status: 'Unpaid', category: 'Consultancy' },
    { id: 3, companyId: 2, projectId: 2, amount: '₹125,000', date: 'Mar 01, 2024', dueDate: 'Mar 15, 2024', status: 'Overdue', category: 'Labor' },
    { id: 4, companyId: 4, projectId: 4, amount: '₹8,200', date: 'Feb 20, 2024', dueDate: 'Mar 20, 2024', status: 'Paid', category: 'Equipment' },
];

export const transactions: Transaction[] = [
    { id: 1, invoiceId: 1, amount: '₹42,500', type: 'Credit', method: 'Wire', date: 'Mar 10, 2024', description: 'Settlement for Steel Reinforcement PO #442', status: 'Settled' },
    { id: 2, invoiceId: 4, amount: '₹8,200', type: 'Credit', method: 'ACH', date: 'Feb 21, 2024', description: 'Equipment Rental - Phase 1', status: 'Settled' },
    { id: 3, amount: '₹1,200', type: 'Debit', method: 'Card', date: 'Jan 12, 2024', description: 'PropelOS Annual Subscription Sync', status: 'Settled' },
    { id: 4, amount: '₹45,000', type: 'Debit', method: 'Wire', date: 'Mar 05, 2024', description: 'Vendor Disbursement - EcoConcrete Solutions', status: 'Processing' },
];


export const reports: Report[] = [
    { id: 1, title: 'Q1 Financial Summary', type: 'Financial', format: 'PDF', size: '2.4 MB', generatedAt: 'Mar 10, 2024', status: 'Ready' },
    { id: 2, title: 'Annual Safety Audit 2023', type: 'Safety', format: 'PDF', size: '15.2 MB', generatedAt: 'Jan 15, 2024', status: 'Ready' },
    { id: 3, title: 'Monthly Progress - Skyline Tower', type: 'Progress', format: 'XLSX', size: '840 KB', generatedAt: 'Mar 01, 2024', status: 'Ready' },
];

export const supportTickets: SupportTicket[] = [
    { id: 1, subject: 'Payment Gateway Timeout', priority: 'High', status: 'Open', category: 'Technical', createdAt: '2h ago', lastUpdate: '15m ago' },
    { id: 2, subject: 'New User Access Required', priority: 'Low', status: 'Resolved', category: 'Access', createdAt: '1d ago', lastUpdate: '4h ago' },
    { id: 3, subject: 'Subscription Tier Upgrade', priority: 'Medium', status: 'In Progress', category: 'Billing', createdAt: '3h ago', lastUpdate: '1h ago' },
];

export const userNotifications: Notification[] = [
    { id: 1, title: 'New Invoice Received', message: 'Invoice #INV-928 for Grand Skyline Tower is ready for review.', time: '2 min ago', read: false, type: 'Info', category: 'Finance' },
    { id: 2, title: 'Milestone Achieved', message: 'Project "Eco Residential" reached 50% completion.', time: '1 hour ago', read: false, type: 'Success', category: 'Project' },
    { id: 3, title: 'Security Alert', message: 'A new login from an unrecognized device in London, UK.', time: '3 hours ago', read: true, type: 'Warning', category: 'User' },
];

export const integrations: Integration[] = [
    { id: 1, name: 'Procore', category: 'ERP', description: 'Construction management software integration.', connected: true, logo: 'P' },
    { id: 2, name: 'SAP S/4HANA', category: 'ERP', description: 'Enterprise resource planning and financial management.', connected: false, logo: 'S' },
    { id: 3, name: 'Google Drive', category: 'Cloud Storage', description: 'Sync your project documents and blueprints.', connected: true, logo: 'G' },
    { id: 4, name: 'Oracle Primavera', category: 'Accounting', description: 'Advanced project portfolio management.', connected: false, logo: 'O' },
];

export const securityLogs: SecurityLog[] = [
    { id: 1, event: 'User Login', user: 'john@atlas.com', ip: '192.168.1.45', location: 'New York, US', time: 'Mar 11, 2024, 09:12 AM', status: 'Success' },
    { id: 2, event: 'API Key Created', user: 'sarah@buildright.com', ip: '192.168.2.12', location: 'Austin, US', time: 'Mar 11, 2024, 08:45 AM', status: 'Success' },
    { id: 3, event: 'Failed Password Attempt', user: 'admin@unknown.com', ip: '45.12.88.92', location: 'Moscow, RU', time: 'Mar 11, 2024, 07:22 AM', status: 'Failure' },
];

// Helper functions for "API" feel
export const getCompanyById = (id: number) => companies.find(c => c.id === id);
export const getProjectsByCompanyId = (companyId: number) => projects.filter(p => p.companyId === companyId);
export const getClientsByCompanyId = (companyId: number) => clients.filter(c => c.companyId === companyId);
export const getVendorsByCompanyId = (companyId: number) => vendors.filter(v => v.companyId === companyId);
export const getMaterialsByCompanyId = (companyId: number) => materials.filter(m => m.companyId === companyId);
export const getUsersByCompanyId = (companyId: number) => users.filter(u => u.companyId === companyId);

export const getProjectById = (id: number) => projects.find(p => p.id === id);
export const getClientById = (id: number) => clients.find(c => c.id === id);
export const getVendorById = (id: number) => vendors.find(v => v.id === id);
export const getMaterialById = (id: number) => materials.find(m => m.id === id);
export const getUserById = (id: number) => users.find(u => u.id === id);

export const getTasksByProjectId = (projectId: number) => projectTasks.filter(t => t.projectId === projectId);
export const getDocuments = () => documents;
export const getActivities = () => activities;

export const getSubscriptions = () => subscriptions;
export const getInvoices = () => invoices;
export const getTransactions = () => transactions;
export const getInvoicesByCompanyId = (companyId: number) => invoices.filter(i => i.companyId === companyId);
export const getSubscriptionsByCompanyId = (companyId: number) => subscriptions.filter(s => s.companyId === companyId);

export const getReports = () => reports;
export const getSupportTickets = () => supportTickets;
export const getUserNotifications = () => userNotifications;
export const getIntegrations = () => integrations;
export const getSecurityLogs = () => securityLogs;
