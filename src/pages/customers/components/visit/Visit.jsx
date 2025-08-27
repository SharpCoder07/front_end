import { useEffect, useState, useCallback } from 'react'
import ListTechVisit from './ListTechVisit'
import ListFieldVisit from './ListFieldVisit'
import FieldVisitService from '../../../../services/FieldVisitService';
import Pagination from '../../../../components/Pagination';
import { PageLimit } from '../../../../utils/ConstantUtils';
import Filters from '../../../../components/Filters';
import UseDebounce from '../../../../hooks/UseDebounce';
import { DebounceDelay } from '../../../../utils/ConstantUtils';
import ConfirmModal from '../../../../modals/ConfirmModal';
import { toast } from 'react-toastify';
import TechVisitService from '../../../../services/TechVisitService';

const Visit = ({ company, customerId, superAdmin }) => {
  const [activeTab, setActiveTab] = useState('fieldVisit');
  const [loading, setLoding] = useState(false);
  const [visits, setVisits] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageLimit = PageLimit;
  const [itemsPerPage, setPageLimit] = useState(pageLimit);
  const offset = (currentPage - 1) * itemsPerPage;
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
  const [appliedFilters, setAppliedFilters] = useState({});
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedFieldVisitId, setSelectedFieldVisitId] = useState(null);

  const filterFields = [
    { name: 'visit_date', placeholder: 'Visit Date', DateDropdown: "yes" },
    { name: 'origin', placeholder: 'Origin', Dropdown: "yes" },
    { name: 'destination', placeholder: 'Destination', Dropdown: "yes" },
    { name: 'contact_person_name', placeholder: 'Contact Person', Dropdown: "yes" },
    { name: 'contact_person_phone', placeholder: 'Phone no', Dropdown: "yes" },
    { name: 'contact_person_email', placeholder: 'Email', Dropdown: "yes" },
    { name: 'purpose', placeholder: 'Purpose', Dropdown: "yes" },
    { name: 'created_by', placeholder: 'Visited By', Dropdown: "yes" },
    { name: 'assigned_by', placeholder: 'Assigned By', Dropdown: "yes" },
    { name: 'status', placeholder: 'Status', Dropdown: "yes" },
  ]
 
  const fetchCustomerVisits = useCallback(async () => {
    setLoding(true);
    try {
      const service =
      activeTab === 'fieldVisit' ? FieldVisitService : TechVisitService;
      const response = await service.getByCustomer({
        id: customerId,
        page: currentPage ?? 1,
        limit: itemsPerPage,
        search: debouncedSearchTerm,
        offset: offset,
        filters: appliedFilters ?? {},
      });
      if (response.status === 200) {
        setLoding(false);
        setVisits(response?.data?.data?.visits);
        setTotalPages(response?.data?.data?.totalPages);
        setCurrentPage(response?.data?.data?.currentPage);
      }
    } catch (error) {
      setLoding(false);
      console.error("Error fetching customer visits:", error);
    }
  }, [activeTab, appliedFilters, currentPage, customerId, debouncedSearchTerm, itemsPerPage, offset]);

  useEffect(() => {
    fetchCustomerVisits();
  }, [fetchCustomerVisits]);

   const handleDeleteClick = (visit) => {
    setSelectedFieldVisitId(visit.id);
    setShowConfirmModal(true);
  }
  const onDelete = async () => {
    try {
      const response = await FieldVisitService.delete(selectedFieldVisitId);
      if (response.status === 200) {
        toast.success(response?.data?.message || 'Field visit deleted successfully.');
        fetchCustomerVisits();
        setShowConfirmModal(false);
      }
    } catch (error) {
      console.error('Error deleting field visit:', error);
      toast.error(error?.response?.data?.message || error?.message || 'Failed to delete field visit. Please try again later.');
    }
  }

  const handleItemsPerPageChange = (e) => {
    setCurrentPage(1);
    setPageLimit(e.target.value);
  }
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  }
  const handleFilterSubmit = (newFilters) => {
    setAppliedFilters(newFilters);
    setCurrentPage(1);
  }
  return (
    <>
      <div className="card row mt-3 mx-5">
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
                getFilterService={
                  activeTab === 'fieldVisit'
                    ? FieldVisitService.getFieldVisitFilter
                    : activeTab === 'techVisit'
                }
                customerId={customerId}
              />
            </div>
          </div>
        </div>
        {/* <div className="card-header">
          <div className="row align-items-center">
            <div className="col">
              <h2 className="header-title">{company}</h2>
            </div> */}
            {/* Removed the Add More and Back buttons */}
          {/* </div>
        </div> */}

        {/* New Tabs */}
        <div className="row align-items-center">
          <div className="col">
            <ul className="nav nav-tabs nav-tabs-sm nav-justified card-header-tabs">
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === 'fieldVisit' ? 'active text-primary' : ''}`}
                  onClick={() => setActiveTab('fieldVisit')}
                >
                  Field Visit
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
          </div>

          {/* Tab Content */}
          <div className="table-responsive">
            {activeTab === 'fieldVisit' && (
              <ListFieldVisit
                customerId={customerId}
                loading={loading}
                visits={visits}
                superAdmin={superAdmin}
                handleDeleteClick={handleDeleteClick}
                offset={offset}
              />
            )}

            {activeTab === 'techVisit' && (
              <ListTechVisit
                customerId={customerId}
                loading={loading}
                visits={visits}
                superAdmin={superAdmin}
              />
            )}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
          />
        </div>
      </div>
      {showConfirmModal && (
        <ConfirmModal
          show={showConfirmModal}
          onCancel={() => setShowConfirmModal(false)}
          onConfirm={onDelete}
          heading="Delete Field Visit"
          content="Are you sure you want to delete this field visit?"
        />
      )}
    </>
  )
}

export default Visit