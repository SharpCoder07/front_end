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