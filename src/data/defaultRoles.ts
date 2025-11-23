import { Role } from '../types';

// Generate unique IDs
let idCounter = 0;
const generateId = () => `id_${++idCounter}_${Date.now()}`;

export const defaultRoles: Role[] = [
  {
    id: 'role_support',
    name: 'IT Support',
    description: 'IT Support Team - Infrastructure, Help Desk & User Support',
    color: '#3B82F6', // Blue
    taskCategories: [
      {
        id: 'cat_support_dept',
        name: 'Department Tasks',
        type: 'department',
        tasks: [
          { id: 'task_enduser', name: 'End-user support', description: 'In-person user technical assistance, Remote troubleshooting', weeklyPlanHours: [5, 5, 5, 5] },
          { id: 'task_hardware', name: 'Hardware management', description: 'Laptop and maintenance, Peripherals management', weeklyPlanHours: [2, 2, 1, 1] },
          { id: 'task_platform', name: 'Platform optimisation & admin', description: 'Microsoft 365 administration, SharePoint site management', weeklyPlanHours: [0.5, 0, 0, 0] },
          { id: 'task_network', name: 'Network infrastructure', description: 'Internet connectivity monitoring, Connectivity troubleshooting', weeklyPlanHours: [1, 1, 1, 1] },
          { id: 'task_admin', name: 'Administration & communication', description: 'Email management and correspondence, Timesheets', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_reporting', name: 'IT reporting', description: 'Monthly IT performance metrics compilation, Network reports', weeklyPlanHours: [4, 0, 0, 0] },
          { id: 'task_lifecycle', name: 'User lifecycle management', description: 'New user onboarding processes, Offboarding, Equipment assignment', weeklyPlanHours: [0.5, 0, 0.5, 0] },
          { id: 'task_asset', name: 'Asset & vendor management', description: 'IT inventory tracking and auditing, Lease-to-Own program', weeklyPlanHours: [0.5, 0.5, 0.5, 0] },
          { id: 'task_training_basic', name: 'Training and capacity building (Basic)', description: 'Basic software skills instruction, Productivity tool introduction', weeklyPlanHours: [0, 0, 1, 0] },
          { id: 'task_training_ai', name: 'Training and capacity building (AI)', description: 'Prompt engineering instruction, AI integration workshops', weeklyPlanHours: [0, 0, 0, 0] },
          { id: 'task_solutions', name: 'Solution development & implementation', description: 'Department-specific application development', weeklyPlanHours: [0.5, 0, 1, 0] },
          { id: 'task_docs', name: 'Documentation & knowledge', description: 'IT policy documentation, SharePoint content organization', weeklyPlanHours: [0, 0, 0, 0] },
        ],
      },
      {
        id: 'cat_support_projects',
        name: 'Internal Projects',
        type: 'internal_project',
        tasks: [
          { id: 'task_workshop', name: 'Workshop - Training and capacity', description: 'Technical training, AI training, Analysis of Feedback', weeklyPlanHours: [4, 0, 0, 0] },
          { id: 'task_leave_mgmt', name: 'Leave management solution', description: 'Digital workflow solution for streamlined leave requests', weeklyPlanHours: [0, 0, 0, 0] },
          { id: 'task_sharepoint', name: 'SharePoint storage optimisation', description: 'Redundancy identification and elimination, Storage optimization', weeklyPlanHours: [4, 2, 0, 0] },
          { id: 'task_ai_usecase', name: 'AI use case & workflow development', description: 'Department needs assessment, Workflow analysis and mapping', weeklyPlanHours: [1, 0, 0, 0] },
          { id: 'task_helpdesk', name: 'IT helpdesk system', description: 'Centralized platform for IT support ticket management', weeklyPlanHours: [0.5, 0.5, 0.5, 0.5] },
          { id: 'task_finance_req', name: 'Finance requisition solution', description: 'Approval workflow automation, Requisition form development', weeklyPlanHours: [0, 0, 0, 0] },
          { id: 'task_leads', name: 'Leads & fundraising funnel solution', description: 'Automated opportunity scoring and SharePoint integration', weeklyPlanHours: [3, 3, 0, 0] },
          { id: 'task_recruitment', name: 'Recruitment solution - Microsoft', description: 'Develop end-to-end recruitment solution integrating Microsoft tools', weeklyPlanHours: [5, 3, 0, 0] },
        ],
      },
    ],
  },
  {
    id: 'role_programs',
    name: 'Programs & Delivery',
    description: 'Program Management - Accelerators, Training Programs & Participant Support',
    color: '#10B981', // Green
    taskCategories: [
      {
        id: 'cat_prog_dept',
        name: 'Department Tasks',
        type: 'department',
        tasks: [
          { id: 'task_prog_coord', name: 'Program coordination', description: 'Scheduling sessions, Managing program calendars', weeklyPlanHours: [6, 6, 6, 6] },
          { id: 'task_participant', name: 'Participant management', description: 'Onboarding entrepreneurs, Progress tracking', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_facilitation', name: 'Session facilitation', description: 'Running workshops, Managing guest speakers', weeklyPlanHours: [8, 8, 8, 8] },
          { id: 'task_curriculum', name: 'Curriculum development', description: 'Content creation, Material updates', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_mentoring', name: 'Mentoring coordination', description: 'Matching mentors with entrepreneurs', weeklyPlanHours: [2, 2, 2, 2] },
          { id: 'task_partner_coord', name: 'Partner coordination', description: 'Managing program partners and stakeholders', weeklyPlanHours: [2, 2, 2, 2] },
          { id: 'task_reporting_prog', name: 'Program reporting', description: 'Impact metrics, Progress reports', weeklyPlanHours: [2, 2, 2, 2] },
          { id: 'task_alumni_mgmt', name: 'Alumni management', description: 'Alumni engagement activities, Network building', weeklyPlanHours: [2, 2, 2, 2] },
        ],
      },
      {
        id: 'cat_prog_projects',
        name: 'Internal Projects',
        type: 'internal_project',
        tasks: [
          { id: 'task_lms', name: 'LMS implementation', description: 'Learning Management System setup and content migration', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_impact', name: 'Impact measurement framework', description: 'Developing comprehensive impact tracking system', weeklyPlanHours: [2, 2, 2, 2] },
          { id: 'task_virtual', name: 'Virtual program development', description: 'Online program delivery infrastructure', weeklyPlanHours: [2, 2, 2, 2] },
        ],
      },
    ],
  },
  {
    id: 'role_bdo',
    name: 'Business Development',
    description: 'Business Development - Partnerships, Fundraising & Client Relations',
    color: '#F59E0B', // Amber
    taskCategories: [
      {
        id: 'cat_bdo_dept',
        name: 'Department Tasks',
        type: 'department',
        tasks: [
          { id: 'task_prospecting', name: 'Prospecting & outreach', description: 'Identifying new funding opportunities, Initial contact', weeklyPlanHours: [6, 6, 6, 6] },
          { id: 'task_proposals', name: 'Proposal development', description: 'Writing grant proposals, Concept notes', weeklyPlanHours: [8, 8, 8, 8] },
          { id: 'task_partner_mgmt', name: 'Partner management', description: 'Relationship management with existing partners', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_contracts', name: 'Contract management', description: 'Agreement drafting, Negotiations', weeklyPlanHours: [2, 2, 2, 2] },
          { id: 'task_donor_report', name: 'Donor reporting', description: 'Progress reports, Financial updates', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_events', name: 'Events & networking', description: 'Industry events, Partner meetings', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_pipeline', name: 'Pipeline management', description: 'CRM updates, Opportunity tracking', weeklyPlanHours: [2, 2, 2, 2] },
        ],
      },
      {
        id: 'cat_bdo_projects',
        name: 'Internal Projects',
        type: 'internal_project',
        tasks: [
          { id: 'task_crm', name: 'CRM optimization', description: 'Salesforce/CRM system improvements', weeklyPlanHours: [2, 2, 2, 2] },
          { id: 'task_collateral', name: 'Marketing collateral', description: 'Pitch decks, Case studies, Success stories', weeklyPlanHours: [2, 2, 2, 2] },
        ],
      },
    ],
  },
  {
    id: 'role_finance',
    name: 'Finance & Operations',
    description: 'Finance & Operations - Budgeting, Accounting & Administrative Support',
    color: '#8B5CF6', // Purple
    taskCategories: [
      {
        id: 'cat_fin_dept',
        name: 'Department Tasks',
        type: 'department',
        tasks: [
          { id: 'task_bookkeeping', name: 'Bookkeeping', description: 'Daily financial transactions, Journal entries', weeklyPlanHours: [6, 6, 6, 6] },
          { id: 'task_payables', name: 'Accounts payable', description: 'Invoice processing, Vendor payments', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_receivables', name: 'Accounts receivable', description: 'Invoice generation, Payment follow-up', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_budgeting', name: 'Budgeting & forecasting', description: 'Budget preparation, Variance analysis', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_grant_fin', name: 'Grant financial management', description: 'Grant budget tracking, Compliance', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_fin_report', name: 'Financial reporting', description: 'Monthly/quarterly financial statements', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_procurement', name: 'Procurement', description: 'Vendor selection, Purchase orders', weeklyPlanHours: [2, 2, 2, 2] },
          { id: 'task_compliance', name: 'Compliance & audit', description: 'Audit preparation, Regulatory compliance', weeklyPlanHours: [2, 2, 2, 2] },
        ],
      },
      {
        id: 'cat_fin_projects',
        name: 'Internal Projects',
        type: 'internal_project',
        tasks: [
          { id: 'task_erp', name: 'ERP implementation', description: 'Financial system upgrades', weeklyPlanHours: [2, 2, 2, 2] },
          { id: 'task_process', name: 'Process automation', description: 'Automating financial workflows', weeklyPlanHours: [2, 2, 2, 2] },
        ],
      },
    ],
  },
  {
    id: 'role_comms',
    name: 'Communications & Marketing',
    description: 'Communications - Content Creation, Brand Management & Digital Marketing',
    color: '#EC4899', // Pink
    taskCategories: [
      {
        id: 'cat_comms_dept',
        name: 'Department Tasks',
        type: 'department',
        tasks: [
          { id: 'task_content', name: 'Content creation', description: 'Blog posts, Articles, Social media content', weeklyPlanHours: [8, 8, 8, 8] },
          { id: 'task_social', name: 'Social media management', description: 'Posting, Engagement, Analytics', weeklyPlanHours: [6, 6, 6, 6] },
          { id: 'task_design', name: 'Design & visual content', description: 'Graphics, Videos, Presentations', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_pr', name: 'Public relations', description: 'Media outreach, Press releases', weeklyPlanHours: [2, 2, 2, 2] },
          { id: 'task_website', name: 'Website management', description: 'Content updates, SEO optimization', weeklyPlanHours: [2, 2, 2, 2] },
          { id: 'task_newsletter', name: 'Newsletter & email marketing', description: 'Email campaigns, Subscriber management', weeklyPlanHours: [2, 2, 2, 2] },
          { id: 'task_brand', name: 'Brand management', description: 'Brand guidelines, Consistency', weeklyPlanHours: [2, 2, 2, 2] },
        ],
      },
      {
        id: 'cat_comms_projects',
        name: 'Internal Projects',
        type: 'internal_project',
        tasks: [
          { id: 'task_rebrand', name: 'Website redesign', description: 'Website overhaul project', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_stories', name: 'Success stories collection', description: 'Entrepreneur impact stories', weeklyPlanHours: [2, 2, 2, 2] },
        ],
      },
    ],
  },
  {
    id: 'role_me',
    name: 'M&E / Research',
    description: 'Monitoring, Evaluation & Research - Data Collection, Analysis & Impact Assessment',
    color: '#06B6D4', // Cyan
    taskCategories: [
      {
        id: 'cat_me_dept',
        name: 'Department Tasks',
        type: 'department',
        tasks: [
          { id: 'task_data_collection', name: 'Data collection', description: 'Surveys, Interviews, Field visits', weeklyPlanHours: [6, 6, 6, 6] },
          { id: 'task_data_analysis', name: 'Data analysis', description: 'Statistical analysis, Data cleaning', weeklyPlanHours: [6, 6, 6, 6] },
          { id: 'task_impact_report', name: 'Impact reporting', description: 'Impact assessments, Evaluation reports', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_framework', name: 'Framework development', description: 'M&E frameworks, Theory of change', weeklyPlanHours: [2, 2, 2, 2] },
          { id: 'task_dashboard', name: 'Dashboard management', description: 'KPI tracking, Visualization updates', weeklyPlanHours: [2, 2, 2, 2] },
          { id: 'task_research', name: 'Research projects', description: 'Market research, Ecosystem studies', weeklyPlanHours: [4, 4, 4, 4] },
        ],
      },
      {
        id: 'cat_me_projects',
        name: 'Internal Projects',
        type: 'internal_project',
        tasks: [
          { id: 'task_bi', name: 'BI tool implementation', description: 'Business intelligence system setup', weeklyPlanHours: [4, 4, 4, 4] },
          { id: 'task_baseline', name: 'Baseline studies', description: 'Program baseline data collection', weeklyPlanHours: [4, 4, 4, 4] },
        ],
      },
    ],
  },
];

export const createEmptyRole = (): Role => ({
  id: `role_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
  name: 'New Role',
  description: 'Role description',
  color: '#6B7280', // Gray
  taskCategories: [
    {
      id: `cat_${Date.now()}_dept`,
      name: 'Department Tasks',
      type: 'department',
      tasks: [],
    },
    {
      id: `cat_${Date.now()}_proj`,
      name: 'Internal Projects',
      type: 'internal_project',
      tasks: [],
    },
  ],
});

export const createEmptyTask = () => ({
  id: `task_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
  name: 'New Task',
  description: 'Task description',
  weeklyPlanHours: [0, 0, 0, 0, 0],
});
