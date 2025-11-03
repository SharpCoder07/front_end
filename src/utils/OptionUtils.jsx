export const statusClasses = {
    open: 'bg-danger',
    disputed: 'bg-warning',
    reopened: 'bg-primary',
    closed: 'bg-success',
    archive: 'bg-danger',
    observation: 'bg-secondary',
};

export const priorityClasses = {
    high: 'bg-danger',
    medium: 'bg-warning',
    low: 'bg-primary',
    urgent: 'bg-danger',
};

export const priorityOptions = [
    { value: 'low', label: 'Low', badgeClass: 'badge bg-warning' },
    { value: 'medium', label: 'Medium', badgeClass: 'badge bg-primary' },
    { value: 'high', label: 'High', badgeClass: 'badge bg-danger' },
];

export const statusOptions = [
    { value: 'open', label: 'Open' },
    { value: 'closed', label: 'Closed' },
    { value: 'reopened', label: 'Reopened' },
    { value: 'disputed', label: 'Disputed' },
    { value: 'observation', label: 'Observation' },
    { value: 'archive', label: 'Archived' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'escalated-to-oem', label: 'Escalated To OEM' },
];

export const businessTypeOptions = [
    { value: 'Distributor', label: 'Distributor' },
    { value: 'Sub-distributer', label: 'Sub-distributer' },
    { value: 'OEM', label: 'OEM' },
    { value: 'Reseller', label: 'Reseller' },
    { value: 'Aggregator', label: 'Aggregator' },
    { value: 'Other', label: 'Other' }
];

export const proposalStatusOptions = [
    { value: 'draft', label: 'Draft' },
    { value: 'sent', label: 'Sent' },
    { value: 'open', label: 'Open' },
    { value: 'revised', label: 'Revised' },
    { value: 'declined', label: 'Declined' },
    { value: 'accepted', label: 'Accepted' },
]

export const currencyOptions = [
    { value: 'inr', label: 'INR' },
    { value: 'usd', label: 'USD' },
    { value: 'eur', label: 'EUR' },
    { value: 'gbp', label: 'GBP' },
    { value: 'aed', label: 'AED' },
];

export const discountTypeOptions = [
    { value: 'no_discount', label: 'No Discount' },
    { value: 'before_tax', label: 'Before Tax' },
    { value: 'after_tax', label: 'After Tax' },
];


export const recurringOptions = [
    { value: 'no', label: 'No' },
    { value: '1', label: 'Every 1 month' },
    { value: '2', label: 'Every 2 months' },
    { value: '3', label: 'Every 3 months' },
    { value: '4', label: 'Every 4 months' },
    { value: '5', label: 'Every 5 months' },
    { value: '6', label: 'Every 6 months' },
    { value: '7', label: 'Every 7 months' },
    { value: '8', label: 'Every 8 months' },
    { value: '9', label: 'Every 9 months' },
    { value: '10', label: 'Every 10 months' },
    { value: '11', label: 'Every 11 months' },
    { value: '12', label: 'Every 12 months' },
    { value: 'custom', label: 'Custom' },
];
export const validityInMonths = {
    "monthly": 1,
    "3 monthly": 3,
    "6 monthly": 6,
    "yearly": 12,
};

export const industryOptions = [
    { value: 'agriculture', label: 'Agriculture' },
    { value: 'automotive', label: 'Automotive' },
    { value: 'banking', label: 'Banking' },
    { value: 'construction', label: 'Construction' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'education', label: 'Education' },
    { value: 'energy', label: 'Energy' },
    { value: 'finance', label: 'Finance' },
    { value: 'government', label: 'Government' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'hospitality', label: 'Hospitality' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'media', label: 'Media' },
    { value: 'retail', label: 'Retail' },
    { value: 'research', label: 'Research' },
    { value: 'staffing-and-recruiting', label: 'Staffing and Recruiting' },
    { value: 'information-technology', label: 'Information Technology' },
    { value: 'transportation', label: 'Transportation' },
    { value: 'other', label: 'Other' },
];

export const empoyeeCountOptions = [
    { value: '1-10', label: '1-10' },
    { value: '11-50', label: '11-50' },
    { value: '51-200', label: '51-200' },
    { value: '201-500', label: '201-500' },
    { value: '501-1000', label: '501-1000' },
    { value: '1001+', label: '1001+' },
]

export const leadStatusOptions = [
    { value: 'enquiry-received', label: 'Enquiry Received', badgeClass: 'badge bg-info' },
    { value: 'in-progress', label: 'In Progress', badgeClass: 'badge bg-info' },
    { value: 'call-done', label: 'Call Done', badgeClass: 'badge bg-secondary' },
    { value: 'follow-up', label: 'Follow Up', badgeClass: 'badge bg-warning' },
    { value: 'invalid', label: 'Invalid', badgeClass: 'badge bg-primary' },
    { value: 'loss', label: 'Loss', badgeClass: 'badge bg-primary' },
    { value: 'mail-done', label: 'Mail Done', badgeClass: 'badge bg-success' },
    { value: 'no-action', label: 'No Action', badgeClass: 'badge bg-danger' },
    { value: 'on-hold', label: 'On Hold', badgeClass: 'badge bg-warning' },
    { value: 'price-awaited', label: 'Price Awaited', badgeClass: 'badge bg-info' },
    { value: 'quotation-shared', label: 'Quotation Shared', badgeClass: 'badge bg-dark' },
    { value: 'won', label: 'Won', badgeClass: 'badge bg-success' },
    { value: 'open', label: 'Open', badgeClass: 'badge bg-danger' },
    { value: 'profiling', label: 'Profiling', badgeClass: 'badge bg-secondary' },
]

export const leadSourceOptions = [
    { value: 'broadline', label: 'Broadline' },
    { value: 'cold-call', label: 'Cold Call' },
    { value: 'company', label: 'Company' },
    { value: 'field-sales-calling', label: 'Field Sales Calling' },
    { value: 'indiamart', label: 'Indiamart' },
    { value: 'mail', label: 'Mail' },
    { value: 'mailer', label: 'Mailer' },
    { value: 'microsoft', label: 'Microsoft' },
    { value: 'old-client', label: 'Old Client' },
    { value: 'other', label: 'Other' },
    { value: 'pre-sale', label: 'Pre Sale' },
    { value: 'referral', label: 'Referral' },
    { value: 'social-media', label: 'Social Media' },
    { value: 'field-visit', label: 'Field Visit' },
    { value: 'warm-call', label: 'Warm Call' },
    { value: 'website', label: 'Website' }
];

export const profilingStatusOptions = [
    { value: 'pending', label: 'Pending', badgeClass: 'badge bg-warning' },
    { value: 'verified', label: 'Verified', badgeClass: 'badge bg-success' },
    { value: 'unverified', label: 'Unverified', badgeClass: 'badge bg-danger' },
    { value: 'convert', label: 'Convert to Lead', badgeClass: 'badge bg-secondary' },
];

export const billingCycleOptions = [
    { value: 'monthly', label: 'Monthly' },
    { value: '3-monthly', label: '3 Monthly' },
    { value: '6-monthly', label: '6 Monthly' },
    { value: 'yearly', label: 'Yearly' },
    { value: 'custom', label: 'Custom' },
];

export const taskStatusOptions = [
    { value: 'not_started', label: 'Not Started', badgeClass: 'badge bg-primary' },
    { value: 'in_progress', label: 'In Progress', badgeClass: 'badge bg-warning' },
    { value: 'completed', label: 'Completed', badgeClass: 'badge bg-success' },
    { value: 'on_hold', label: 'On Hold', badgeClass: 'badge bg-danger' },
    { value: 'awaiting_feedback', label: 'Awaiting Feedback', badgeClass: 'badge bg-info' },
    { value: 'testing', label: 'Testing', badgeClass: 'badge bg-secondary' },
];

export const productTicketTypeOptions = [
    { value: 'demo', label: 'Demo' },
    { value: 'installation', label: 'Installation' },
    { value: 'other', label: 'Other' },
];

export const customerStatusOptions = [
    { value: 'active', label: 'Active', badgeClass: 'badge bg-success' },
    { value: 'inactive', label: 'Inactive', badgeClass: 'badge bg-danger' },
    { value: 'blacklisted', label: 'Blacklisted', badgeClass: 'badge bg-dark' }
];

export const fieldVisitOptions = [
    { value: 'personal', label: 'Personal' },
    { value: 'business', label: 'Business' },
    { value: 'other', label: 'Other' },
];

export const companyTypeOptions = [
    { value: 'llp', label: 'LLP' },
    { value: 'limited', label: 'Limited' },
    { value: 'private-limited', label: 'Private Limited' },
    { value: 'sole-proprietorship', label: 'Sole Proprietorship' },
    { value: 'other', label: 'Other' },
]

export const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
]

export const statusOptionsForSelect = [
    { value: 'active', label: 'Active', is_default: true },
    { value: 'inactive', label: 'Inactive', is_default: false },
    { value: 'archived', label: 'Archived', is_default: false },
];

export const categoryTypeOptions = [
    { value: 'regular', label: 'Regular', is_default: true },
    { value: 'subscription', label: 'Subscription', is_default: false },
];

export const productStatusOptions = [
    { value: 'published', label: 'Published', badgeClass: 'badge bg-success' },
    { value: 'drafted', label: 'Drafted', badgeClass: 'badge bg-danger' },
];

export const fieldVisitStatusOptions = [
    { value: 'in-progress', label: 'In Progress', badgeClass: 'badge bg-info' },
    { value: 'cancelled', label: 'Cancelled', badgeClass: 'badge bg-danger' },
    { value: 'not-available', label: 'Not Available', badgeClass: 'badge bg-secondary' },
    { value: 'meeting-done', label: 'Meeting Done', badgeClass: 'badge bg-primary' },
    { value: 'lead-generated', label: 'Lead Generated', badgeClass: 'badge bg-success' },
]

export const customerOrderStageOptions = [
    { value: 'no-action', label: 'No Action' },
    { value: 'intent-received', label: 'Intent Received' },
    { value: 'lost', label: 'Lost' },
    { value: 'call-not-answered', label: 'Call Not Answered' },
    { value: 'upgrade', label: 'Upgrade' },
    { value: 'po-received', label: 'PO Received' },
    { value: 'payment-received', label: 'Payment Received' },
]

export const customerOrderStageClasses = {
    'no-action': 'bg-warning',
    'intent-received': 'bg-info',
    'lost': 'bg-success',
    'call-not-answered': 'bg-danger',
    'upgrade': 'bg-primary',
    'po-received': 'bg-secondary',
    'payment-received': 'bg-success',
}

export const travelByOptions = [
    { value: 'auto', label: 'Auto' },
    { value: 'ola-ubar-rapido', label: 'Ola/Ubar/Rapido' },
    { value: 'personal_car', label: 'Personal Car' },
    { value: 'personal_bike', label: 'Personal Bike' },
    { value: 'company_car', label: 'Company Car' },
    { value: 'bus', label: 'Bus' },
    { value: 'train', label: 'Train' },
    { value: 'flight', label: 'Flight' },
    { value: 'other', label: 'Other' },
];

export const paymentTermsOptions = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'monthly_with_annual_commitment', label: 'Monthly with Annual Commitment' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: '6_months', label: '6 Months' },
    { value: 'annual', label: 'Annual' },
    { value: '2_years', label: '2 Years' },
    { value: '3_years', label: '3 Years' },
    { value: '5_years', label: '5 Years' },
];

export const assignUnAssignOptions = [
    { label: 'Assign', value: 'assigned' },
    { label: 'Unassign', value: 'unassigned' },
];

export const activeInactiveStatusOptions = [
    { value: 'active', label: 'Active', badgeClass: 'badge bg-success' },
    { value: 'inactive', label: 'Inactive', badgeClass: 'badge bg-danger' },
];

export const actionRoleOptions = [
    { value: 'assignedTo', label: 'Assigned To' },
    { value: 'assignedBy', label: 'Assigned By' },
];

export const MONTHS = [
  { value: 1, label: "January" },
  { value: 2, label: "February" },
  { value: 3, label: "March" },
  { value: 4, label: "April" },
  { value: 5, label: "May" },
  { value: 6, label: "June" },
  { value: 7, label: "July" },
  { value: 8, label: "August" },
  { value: 9, label: "September" },
  { value: 10, label: "October" },
  { value: 11, label: "November" },
  { value: 12, label: "December" },
];

export const CHART_TYPES_OPTIONS = [
    { value: "bar", label: "Bar Chart" },
    { value: "line", label: "Line Chart" },
]

export const CHART_TIMEFRAME_OPTIONS = [
    { value: "daily", label: "📊 Daily" },
    { value: "weekly", label: "📊 Weekly" },
    { value: "monthly", label: "📅 Monthly" },
];

export const renderAssign = (row, handleFunctionAssign) => {
    const assignedUser = row.assignedTo?.name || 'Unassigned';
    return (
        <span
            className={`badge ${row.assignedTo ? 'bg-success' : 'bg-danger'}`}
            onClick={(e) => {
                e.preventDefault();
                handleFunctionAssign?.(row.id);
            }}
        >
            {assignedUser}
        </span>
    );
};
