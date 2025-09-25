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
        { Header: 'Created At', accessor: 'createdAt', sortBy: 'createdAt', sortable: true, },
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