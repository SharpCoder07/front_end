import { gql } from '@apollo/client';

export const GET_VENDORS = gql`
    query GetVedors($limit: Int, $offset: Int, $filter: VendorFilterInput, $search: String, $orderBy: String, $sortOrder: SORT_ORDER) {
        vendors(limit: $limit, offset: $offset, filter: $filter, search: $search, orderBy: $orderBy, sortOrder: $sortOrder) {
            total
            filtered
            pages
            current
            limit
            hasNextPage
            hasPrevPage
            data {
                id
                company
                company_type
                business_type
                gst_no
                official_phone
                official_email
                city
                state
                country
                website
                status
                credit_limit
                payment_terms
                createdBy {
                    id
                    name
                }
                createdAt
            }
        }
    }
`;

export const GET_VENDOR = gql`
    query GetVendor($id: ID!) {
        vendor(id: $id) {
            id
            company
            company_type
            business_type
            gst_no
            official_phone
            official_email
            city
            state
            country
            website
            status
            credit_limit
            payment_terms
            createdBy {
                id
                name
            }
            createdAt
        }
    }
`;

export const GET_VENDOR_FIELD_VALUES = gql`
    query GetVedorFieldValues($field: String!, $search: String){
        vendorFieldValues(field: $field, search: $search){
            value
        }
    }
`;
