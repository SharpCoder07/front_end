import React, { useState, useEffect,useCallback } from 'react';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import CustomersService from "../../services/CustomersService";
import { toast, ToastContainer } from 'react-toastify';
import CommonTable from '../../components/CommonTable';
import Pagination from '../../components/Pagination';
import Filters from '../../components/Filters';
import UseDebounce from '../../hooks/UseDebounce';
import { PageLimit } from '../../utils/ConstantUtils';
import { DebounceDelay } from '../../utils/ConstantUtils'

const Customer = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const pageLimit = PageLimit || 20;
  const [itemsPerPage, setPageLimit] = useState(pageLimit);
  const offset = (currentPage - 1) * itemsPerPage;
  const [appliedFilters, setAppliedFilters] = useState({});
  const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);

  const columns = [
    { Header: '', accessor: '', sample: 'Sample Data' },
    { Header: '#', accessor: 'id' , sample: 'Sample Data' },
    { Header: 'Company', accessor: 'company', sample: 'Sample Data' },
    { Header: 'GST Number', accessor: 'gst_no', sample: 'Sample Data' },
    { Header: 'Phone No', accessor: 'phone', sample: 'Sample Data' },
    { Header: 'Official Email', accessor: 'official_email', sample: 'Sample Data' },
    { Header: 'Website', accessor: 'website', sample: 'Sample Data' },
    { Header: 'Currency', accessor: 'currency', sample: 'Sample Data' },
    { Header: 'City', accessor: 'city', sample: 'Sample Data' },
    { Header: 'State', accessor: 'state', sample: 'Sample Data' },
    { Header: 'Country', accessor: 'country', sample: 'Sample Data' },
    { Header: 'Zipcode', accessor: 'zipcode', sample: 'Sample Data' },
    { Header: 'Address', accessor: 'address', sample: 'Sample Data' },
    { Header: 'Industry Type', accessor: 'industry_type', sample: 'Sample Data' },
    { Header: 'Employee Count', accessor: 'employee_count', sample: 'Sample Data' },
    { Header: 'Created By', accessor: 'createdBy', sample: 'Sample Data' },

  ];
  const [selectedRows, setSelectedRows] = useState([]);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await CustomersService.getAll({
        page: currentPage,
        limit: itemsPerPage,
        search: debouncedSearchTerm,
        offset: offset || 0,
        filters: appliedFilters,
      });
      if (response.status === 200 && response.data.success) {
        setRows(response?.data?.data?.customers);
        setTotalPages(response?.data?.data?.totalPages);
        setCurrentPage(response?.data?.data?.currentPage);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error(error?.response?.data?.message || error?.message);
    } finally {
      setLoading(false);
    }
  }, [currentPage, itemsPerPage, debouncedSearchTerm, offset, appliedFilters])

  useEffect(() => {
    fetchData();
  }, [appliedFilters, fetchData]);


  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleItemsPerPageChange = (e) => {
    setCurrentPage(1);
    setPageLimit(e.target.value);
  };

  const handleFilterSubmit = (newFilters) => {
    setAppliedFilters(newFilters);
  };

  const filterFields = [
    { name: 'company', placeholder: 'Company Name' },
    { name: 'gst_no', placeholder: 'GST No' },
    { name: 'phone', placeholder: 'Phone No' },
    { name: 'official_email', placeholder: 'Official Email' },
    { name: 'website', placeholder: 'Website' },
    { name: 'currency', placeholder: 'Currency' },
    { name: 'city', placeholder: 'City' },
    { name: 'industry_type', placeholder: 'Industry Type' },
    { name: 'created_by', placeholder: 'Created By' },
  ];

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 ">
              <PageHeader title="Customers" button_label="Create" link_to="create" className="btn btn-sm btn-primary" />
              <div className="tab-content">
                <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                  <div className="card">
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
                          {/* Use the Filters component here */}
                          <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} />
                        </div>
                      </div>
                    </div>

                    {/* Common Table component*/}
                    <CommonTable
                      loading={loading}
                      rows={rows}
                      columns={columns}
                      selectedRows={selectedRows}
                      setSelectedRows={setSelectedRows}
                      basePath="customers"
                      showLimitedOptions={false}
                      offset={offset}
                    />
                    <ToastContainer />

                    {/* Pagination Component */}
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      setCurrentPage={setCurrentPage}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default Customer;
