import React, { useState } from 'react'
import CommonTable from '../../../../components/CommonTable'
import { leadStatusOptions } from '../../../../utils/OptionUtils';
import ViewFieldData from '../../../../modals/ViewFieldData';
import ChangeStatusModal from '../../../../modals/ChangeStatus';
import { useForm } from 'react-hook-form';


const ListCustomerLeads = ({ leads, loading, superAdmin, onSubmitStatus, handleClose, showStatusModal, setShowStatusModal, setSelectedLeadId, handleShowAssignModal, handleSelectAllChange,
  onCheckboxChange, selectedRows, setSelectedRows, handleShowFvAssignModal, handleDelete }) => {
  const { control: statusControl, handleSubmit: handleStatusSubmit, register: statusRegister, formState: { errors: statusErrors } } = useForm();
  const [viewFieldDataModal, setViewFieldDataModal] = useState(false);
  const [leadProducts, setLeadProducts] = useState([]);


  const handleViewProducts = (products) => {
    setViewFieldDataModal(true);
    setLeadProducts(products);
  }


  const columns = [
    { Header: '', accessor: '', sample: 'Sample Data' },
    { Header: '#', accessor: 'id', sample: 'Sample Data' },
    { Header: 'Company', accessor: 'company', sample: 'Sample Data', freeze: true, visible: false },
    { Header: 'Name', accessor: 'name', sample: 'Sample Data' },
    { Header: 'Email', accessor: 'email', sample: 'Sample Data' },
    { Header: 'Phone No', accessor: 'phone', sample: 'Sample Data' },
    { Header: 'Products', accessor: 'products', sample: 'Sample Data', buttons: ['view'] },
    { Header: 'Status', accessor: 'status', sample: 'Sample Data' },
    { Header: 'Source', accessor: 'source', sample: 'Sample Data' },
    { Header: 'City', accessor: 'city', sample: 'Sample Data' },
    { Header: 'Rescheduled', accessor: 'callLogs', sample: 'Sample Data' },
    { Header: 'Assigned To', accessor: 'assignedTo', sample: 'Sample Data' },
    { Header: 'Assigned By', accessor: 'assignedBy', sample: 'Sample Data' },
    { Header: 'Field Visit Assigned To', accessor: 'fvAssignedTo', sample: 'Sample Data' },
    { Header: 'Field Visit Assigned By', accessor: 'fvAssignedBy', sample: 'Sample Data' },
    { Header: 'Created By', accessor: 'createdBy', sample: 'Sample Data' },
    { Header: 'Action', accessor: 'action', sample: 'Sample Data', buttons: ['delete'] },
  ];

  const handleShowStatusModal = (leadId) => {
    setSelectedLeadId(leadId);
    setShowStatusModal(true);
  }
  return (
    <>
      <CommonTable
        loading={loading}
        rows={leads}
        columns={columns}
        statusOptions={leadStatusOptions}
        basePath="leads"
        superAdmin={superAdmin}
        handleFieldView={handleViewProducts}
        handleShowStatusModal={handleShowStatusModal}
        handleShowAssignModal={handleShowAssignModal}
        handleSelectAllChange={handleSelectAllChange}
        selectedRows={selectedRows}
        setSelectedRows={setSelectedRows}
        handleShowFvAssignModal={handleShowFvAssignModal}
        onCheckboxChange={onCheckboxChange}
        handleDelete={handleDelete}

      />
      {viewFieldDataModal && (
        <ViewFieldData
          show={viewFieldDataModal}
          onCancel={() => setViewFieldDataModal(false)}
          fieldData={leadProducts}
          fieldName="Products"
        />
      )}

      <ChangeStatusModal
        show={showStatusModal}
        handleClose={handleClose}
        handleSubmit={handleStatusSubmit}
        control={statusControl}
        status={leadStatusOptions}
        onSubmit={onSubmitStatus}
        errors={statusErrors}
        register={statusRegister}
      />

    </>


  )
}

export default ListCustomerLeads