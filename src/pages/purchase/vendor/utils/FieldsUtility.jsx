import { customerStatusOptions } from "../../../../utils/OptionUtils";

export const columns = [
        { Header: 'Company Id', accessor: 'id', anchor: { type: 'link', basePath: `/purchase/vendor` }, sortable: true },
        { Header: 'Company', accessor: 'company', freeze: true, anchor: { type: 'link', basePath: `/purchase/vendor` },  sortable: true },
        { Header: 'Company Type', accessor: 'company_type' },
        { Header: 'Business Type', accessor: 'business_type' },
        { Header: 'Official Phone', accessor: 'official_phone' },
        { Header: 'Official Email', accessor: 'official_email' },
        { Header: 'City', accessor: 'city' },
        { Header: 'State', accessor: 'state' },
        { Header: 'Country', accessor: 'country' },
        { Header: 'Status', accessor: 'status' },
        { Header: 'Created By', accessor: 'createdBy' },
        { Header: 'Created At', accessor: 'createdAt', sortBy: 'createdAt', sortable: true, isDate: true},
        { Header: 'Action', accessor: 'action', actions : [{ type: 'delete' }, { type: 'edit', basePath: `/purchase/vendor`, path: 'edit' }] },

];
export const filterFields = [
        { name: 'company', placeholder: 'Company Name', Dropdown: "yes" },
        { name: 'company_type', placeholder: 'Company Type', Dropdown: "yes" },
        { name: 'gst_no', placeholder: 'GST No', Dropdown: "yes" },
        { name: 'official_phone', placeholder: 'Official Phone No', Dropdown: "yes" },
        { name: 'official_email', placeholder: 'Official Email', Dropdown: "yes" },
        { name: 'website', placeholder: 'Website', Dropdown: "no" },
        { name: 'currency', placeholder: 'Currency', Dropdown: "yes" },
        { name: 'city', placeholder: 'City', Dropdown: "yes" },
        { name: 'industry_type', placeholder: 'Industry Type', Dropdown: "yes" },
        { name: 'created_by', placeholder: 'Created By', Dropdown: "yes" },
        { name: 'createdAt', placeholder: 'Created At', Dropdown: "no", isDate: true },
        { name: 'status', placeholder: 'Status', Dropdown: "yes", options: customerStatusOptions },
];

export const vendorFields = [
        { label: 'Company', key: 'company' },
        { label: 'Company Type', key: 'company_type' },
        { label: 'Business Type', key: 'business_type' },
        { label: 'No. of employees', key: 'employee_count' },
        { label: 'Linkedin Url', key: 'linkedin_url' },
];

export const contactFields = [
        { label: 'Ofiicial Phone', key: 'official_phone' },
        { label: 'Ofiicial Email', key: 'official_email' },
        { label: 'Address', key: 'address' },
        { label: 'City', key: 'city' },
        { label: 'State', key: 'state' },
        { label: 'Country', key: 'country' },
        { label: 'Zip Code', key: 'zipcode' },
        { label: 'Website', key: 'website' },
]
export const allowedVendorFields = [
        "company",
        "company_type",
        "business_type",
        "gst_no",
        "official_phone",
        "official_email",
        "city",
        "state",
        "country",
        "website",
        "status",
        "credit_limit",
        "payment_terms"
];
export const STATUS = [
        'active',
        'inactive',
        'blacklisted',
];
export const vendorFilterFields = [
    {field: 'company', type: 'string', label: 'Company', },
    {field: 'company_type', type: 'string', label: 'Company Type',},
    {field: 'business_type', type: 'string', label: 'Business Type',},
    {field: 'associated_oem', type: 'string', label: 'Associated OEM', },
    {field: 'pan_no', type: 'string', label: 'PAN No', },
    {field: 'msme', type: 'string', label: 'MSME', },
    {field: 'gst_no', type: 'string', label: 'GST No', },
    {field: 'cin_no', type: 'string', label: 'CIN No', },
    {field: 'official_phone', type: 'string', label: 'Official Phone', },
    {field: 'official_email', type: 'string', label: 'Official Email', },
    {field: 'website', type: 'string', label: 'Website', },
    {field: 'employee_count', type: 'string', label: 'Employee Count', },
    {field: 'currency', type: 'string', label: 'Currency',},
    {field: 'address', type: 'string', label: 'Address', },
    {field: 'city', type: 'string', label: 'City', },
    {field: 'state', type: 'string', label: 'State', },
    {field: 'zipcode', type: 'string', label: 'Zipcode', },
    {field: 'country', type: 'string', label: 'Country', },
    {field: 'credit_limit', type: 'number', label: 'Credit Limit',},
    {field: 'payment_terms', type: 'string', label: 'Payment Terms', },
    {field: 'status', type: 'string', label: 'Status', options: STATUS },
    {field: 'created_at', type: 'date', label: 'Created At',},
    {field: 'updated_at', type: 'date', label: 'Updated At',},
    {field: 'deleted_at', type: 'date', label: 'Deleted At', },
    {field: 'cretedBy.name', type: 'string', label: 'Created By Name',  relation: 'createdBy'},
];