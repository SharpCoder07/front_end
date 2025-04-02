export const statusClasses = {
    open: 'bg-danger',
    disputed: 'bg-warning',
    reopened: 'bg-primary',
    closed: 'bg-success',
};

export const priorityClasses = {
    high: 'bg-danger',
    medium: 'bg-warning',
    low: 'bg-primary',
    urgent: 'bg-danger',
};

export const priorityOptions = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
];

export const statusOptions = [
    { value: 'open', label: 'Open' },
    { value: 'closed', label: 'Closed' },
    { value: 'reopened', label: 'Reopened' },
    { value: 'disputed', label: 'Disputed' },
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
    { value: 'usd', label: 'USD' },
    { value: 'eur', label: 'EUR' },
    { value: 'gbp', label: 'GBP' },
    { value: 'inr', label: 'INR' },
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
export const validityInMonths ={
    "monthly": 1,
    "3 monthly": 3,
    "6 monthly": 6,
    "yearly" : 12,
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
