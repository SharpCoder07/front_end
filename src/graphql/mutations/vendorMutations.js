import { gql } from "@apollo/client";

export const CREATE_VENDOR = gql`
    mutation CreateVendor($input: CreateVendorInput!) {
        createVendor(input: $input) {
            id
            company
            company_type
            business_type
            gst_no
            status
        }
    }
`;

export const UPDATE_VENDOR = gql`
  mutation UpdateVendor($id: ID!, $data: VendorInput!) {
    update(id: $id, data: $data) {
      id
      company
      company_type
      business_type
      gst_no
      status
    }
  }
`;

export const DELETE_VENDOR = gql`
  mutation DeleteVendor($id: ID!) {
    delete(id: $id)
  }
`;

export const CHANGE_VENDOR_STATUS = gql`
  mutation ChangeStatus($id: ID!, $data: ChangeStatusInput!) {
    changeStatus(id: $id, data: $data) {
      id
      status
    }
  }
`;