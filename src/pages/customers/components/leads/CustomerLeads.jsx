import React, { useEffect, useState, useCallback } from 'react'
import Filters from '../../../../components/Filters'
import ListCustomerLeads from './ListCustomerLeads'
import Pagination from '../../../../components/Pagination';
import { DebounceDelay, PageLimit } from '../../../../utils/ConstantUtils';
import UseDebounce from '../../../../hooks/UseDebounce';
import CustomersService from '../../../../services/CustomersService';
import usePreservedFilters from '../../../../hooks/usePreservedFilters';
import { toast } from 'react-toastify';
import LeadsService from '../../../../services/LeadsService';
import { useForm } from 'react-hook-form';
import Assign from '../../../../modals/Assign';
import { fetchFormattedUsers } from '../../../../utils/api/UserApiUtils';
import FvAssign from '../../../../modals/FvAssign';
import ConfirmModal from '../../../../modals/ConfirmModal';

const CustomerLeads = ({ customerId, company, superAdmin }) => {
  const { appliedFilters, currentPage, setCurrentPage, searchTerm, setSearchTerm, handleFilterSubmit } = usePreservedFilters("/leads");
  const { control, handleSubmit, formState: { errors } } = useForm();
  const { control: fvAssignController, handleSubmit: fvAssignHandleSubmit } = useForm();
  const { reset } = useForm();
  const [loading, setLoding] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const pageLimit = PageLimit;
  const [itemsPerPage, setPageLimit] = useState(pageLimit);
  const offset = (currentPage - 1) * itemsPerPage;
  const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
  const [leads, setleads] = useState([]);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [assigneeList, setAssigneeList] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showFvAssignModal, setShowFvAssignModal] = useState(false);


  const filterFields = [
    { name: 'name', placeholder: 'Name', Dropdown: "yes" },
  ]
  const fetchCustomerLeads = useCallback(async () => {
    try {
      let params = {
        limit: itemsPerPage,
        offset: offset,
        search: debouncedSearchTerm,
        filters: appliedFilters,
        company: company
      }
      const response = await CustomersService.getCustomerLeads(params);
      if (response.status === 200) {
        setLoding(false);
        setleads(response?.data?.data?.leads);
        setCurrentPage(response?.data?.data?.currentPage);
        setTotalPages(response?.data?.data?.totalPages);
      }
    } catch (error) {
      setLoding(false);
      console.error("Error fetching leads in customer:", error);
    }
  }, [itemsPerPage, offset, debouncedSearchTerm, appliedFilters, company, setCurrentPage]);
  useEffect(() => {
    fetchCustomerLeads();
  }, [fetchCustomerLeads])
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  }
  const handleItemsPerPageChange = (event) => {
    setCurrentPage(1);
    setPageLimit(event.target.value);
  }

  const handleDeleteClick = (id) => {
    console.log(id);
  }

  const handleClose = () => {
    setShowStatusModal(false);
    setShowAssignModal(false);
    setShowFvAssignModal(false);
  }

  const onSubmitStatus = async (data) => {
    if (!selectedLeadId) return;
    try {
      const response = await LeadsService.changeLeadStatus(selectedLeadId, { data });
      if (response.status === 200) {
        const responseData = response?.data?.data;
        reset();
        setleads(prevRows => prevRows.map(row =>
          row.id === selectedLeadId ? { ...row, status: responseData.status } : row
        ));
        toast.success(response?.data?.message || "Lead status updated successfully");
        handleClose();
      }
      else {
        toast.error(response?.data?.message || "An error occurred while updating lead status");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error updating lead status');
      console.error('Error in updating lead status', error);
    }
  };

  const onAssignSubmit = async (data) => {
    try {
      const assigneeIds = data.assignee.map((assignee) => assignee.value);
      for (let leadId of selectedRows) {
        const requestBody = {
          data: {
            assigned_to: assigneeIds,
          },
        };
        const response = await LeadsService.leadAssignToUser(leadId, requestBody);
        if (response.status === 200) {
          const responseData = response?.data?.data;
          reset();
          setleads(prevRows => prevRows.map(row =>
            row.id === leadId ? {
              ...row,
              assigned_to: responseData.assigned_to, // The ID
              assignedTo: responseData.assignedTo // The full assigned user object
            } : row
          ));
          toast.success(response?.data?.message || "Lead status updated successfully");
          handleClose();
        }
        else {
          toast.error(response?.data?.message || "An error occurred while updating lead status");
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error updating lead status');
      console.error('Error in updating lead status', error);
    }
  }

  const fetchUsers = async () => {
    try {
      const users = await fetchFormattedUsers();
      setAssigneeList(users);
    } catch (error) {
      console.error("Error fetching users", error);
    }
  }

  const handleShowAssignModal = (leadId) => {
    setShowAssignModal(true);
    setSelectedRows(leadId)
    setSelectedLeadId(leadId);
    fetchUsers();
  }

  const handleSelectAllChange = (e) => {
    const isChecked = e.target.checked;
    if (isChecked && leads.length > 0) {
      setSelectedRows(leads.map(row => row.id));
    } else {
      setSelectedRows([]);

    }
  };

  const handleCheckboxChange = (rowId) => {
    setSelectedRows(prevSelectedRows =>
      prevSelectedRows.includes(rowId)
        ? prevSelectedRows.filter(id => id !== rowId)
        : [...prevSelectedRows, rowId]
    );

    if (!selectedRows.includes(rowId)) {

    } else if (selectedRows.length === 1) {

    }
  };

  const onSubmitFvAssignee = async (data) => {
    try {
      console.log('selectedLeadId', selectedLeadId);
      console.log('data', typeof (data.fvAssignee));
      const fvAssigneeId = data?.fvAssignee?.value;
      for (let leadId of selectedRows) {
        const requestBody = {
          data: {
            fv_assigned_to: fvAssigneeId,
          },
        };
        const response = await LeadsService.leadFvAssignToUser(leadId, requestBody);
        if (response.status === 200) {
          const responseData = response?.data?.data;
          reset();
          setleads(prevRows => prevRows.map(row =>
            row.id === leadId ? {
              ...row,
              fv_assigned_to: responseData.fv_assigned_to, // The ID
              fvAssignedTo: responseData.fvAssignedTo // The full assigned user object
            } : row
          ));
          toast.success(response?.data?.message || "Lead field visit assigned successfully");
          handleClose();
        }
        else {
          toast.error(response?.data?.message || "An error occurred while assigning lead");
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error updating lead status');
      console.error('Error in fvassigning lead', error);
    }
  }

  const handleShowFvAssignModal = (leadIds) => {
    fetchUsers();
    setSelectedRows(leadIds);
    setShowFvAssignModal(true);
  }

    const handleDelete = async (id) => {
    setShowConfirmModal(true);
    setSelectedLeadId(id);
  }

   const onDelete = async (id) => {
    try {
      const response = await LeadsService.delete(id);
      if (response.status === 200) {
        toast.success(response?.data?.message);
        fetchCustomerLeads();
        return true;
      } else {
        toast.error(response?.data?.message || 'Failed to delete lead.');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error in deleting lead');
      console.error("Error in deleting lead", error);
    }
  };
  return (
    <>
      <div className="card row">
        <div className="card-header">
          <div className="row align-items-center">
            <div className="col">
              <form>
                <div className="input-group input-group-flush input-group-merge input-group-reverse">
                  <input
                    className="form-control list-search"
                    type="search"
                    placeholder="Search"
                    value={searchTerm}
                    onChange={handleSearchChange}
                  />
                  <span className="input-group-text">
                    <i className="fe fe-search" />
                  </span>
                </div>
              </form>
            </div>
            <div className="col-auto me-n3">
              <form>
                <select
                  className="form-select form-select-sm form-control-flush"
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                >
                  <option value="20">20 per page</option>
                  <option value="40">40 per page</option>
                  <option value="60">60 per page</option>
                  <option value="100">100 per page</option>

                </select>
              </form>
            </div>
            <div className="col-auto">
              <Filters
                filterFields={filterFields}
                onApplyFilters={handleFilterSubmit}
                //    getFilterService={
                //      activeTab === 'fieldVisit'
                //        ? FieldVisitService.getFieldVisitFilter
                //        : activeTab === 'techVisit'
                //    }
                customerId={customerId}
              />
            </div>
          </div>
        </div>
        <div className="card-header">
          <div className="row align-items-center">
            <div className="col">
              <h2 className="header-title">{company}</h2>
            </div>
            {/* Removed the Add More and Back buttons */}
          </div>
        </div>

        {/* New Tabs */}
        <div className="row align-items-center">
          {/* <div className="col">
               <ul className="nav nav-tabs nav-tabs-sm nav-justified card-header-tabs">
                 <li className="nav-item">
                   <button
                     className={`nav-link ${activeTab === 'leads' ? 'active text-primary' : ''}`}
                     onClick={() => setActiveTab('leads')}
                   >
                    Leads
                   </button>
                 </li>
                 <li className="nav-item">
                   <button
                     className={`nav-link ${activeTab === 'techVisit' ? 'active text-primary' : ''}`}
                     onClick={() => setActiveTab('techVisit')}
                   >
                     Tech Visit
                   </button>
                 </li>
               </ul>
             </div> */}

          {/* Tab Content */}
          <div className="table-responsive">
            {/* {activeTab === 'leads' && ( */}
            <ListCustomerLeads
              customerId={customerId}
              loading={loading}
              leads={leads}
              superAdmin={superAdmin}
              handleDeleteClick={handleDeleteClick}
              offset={offset}
              showStatusModal={showStatusModal}
              setShowStatusModal={setShowStatusModal}
              onSubmitStatus={onSubmitStatus}
              handleClose={handleClose}
              setSelectedLeadId={setSelectedLeadId}
              selectedLeadId={selectedLeadId}
              handleShowAssignModal={handleShowAssignModal}
              handleSelectAllChange={handleSelectAllChange}
              onCheckboxChange={handleCheckboxChange}
              selectedRows={selectedRows}
              setSelectedRows={setSelectedRows}
              handleShowFvAssignModal={handleShowFvAssignModal}
              handleDelete={handleDelete}
            />
            {/* )} */}

            {/* {activeTab === 'techVisit' && (
                 <ListTechVisit
                   customerId={customerId}
                   loading={loading}
                   visits={visits}
                   superAdmin={superAdmin}
                 />
               )}
             </div> */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              setCurrentPage={setCurrentPage}
            />
          </div>
        </div>
      </div>

      {showAssignModal && (
        <Assign
          show={showAssignModal}
          handleClose={handleClose}
          handleSubmit={handleSubmit}
          control={control}
          assigneeList={assigneeList}
          onSubmit={onAssignSubmit}
          errors={errors}
        />
      )}
      {showFvAssignModal && (
        <FvAssign
          show={showFvAssignModal}
          handleClose={handleClose}
          handleSubmit={fvAssignHandleSubmit}
          control={fvAssignController}
          fvAssigneeList={assigneeList}
          onSubmit={onSubmitFvAssignee}
          errors={errors}
        />

      )}

      {showConfirmModal && (
        <ConfirmModal
          show={showConfirmModal}
                        onCancel={() => setShowConfirmModal(false)}
                        onConfirm={async () => {
                          const success = await onDelete(selectedLeadId);
                          if (success) {
                            setShowConfirmModal(false);
                            setSelectedLeadId(null);
                          }
                        }}
                        content="Are you sure you want to delete this lead?"
                      />
      )}

    </>

  )
}

export default CustomerLeads