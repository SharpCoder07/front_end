import { useCallback, useEffect, useState } from "react";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import RolesService from "../../services/RolesService";
import { useNavigate } from "react-router-dom";
import EditRoleModal from "./EditRoleModal";
import { toast } from "react-toastify";

import Pagination from '../../components/Pagination';
import CommonTable from '../../components/CommonTable';
import Filters from '../../components/Filters';
import UseDebounce from '../../hooks/UseDebounce';
import { PageLimit } from '../../utils/ConstantUtils';
import { DebounceDelay } from '../../utils/ConstantUtils'
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';

const ListRole = () => {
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
    { Header: '#', accessor: 'id', sample: 'Sample Data' },
    { Header: 'Name', accessor: 'role_name', sample: 'Sample Data' },
    { Header: 'Label', accessor: 'label', sample: 'Sample Data' },
    { Header: 'Action', accessor: 'action1', sample: 'Sample Data' },
  ];
  const [selectedRows, setSelectedRows] = useState([]);
  const [rows, setRows] = useState([]);
  const [errors, setErrors] = useState('');
  const [alert, setAlert] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState({ name: "", label: "" });
  const [user, setUser] = useState({});
  const navigate = useNavigate();
  const { showFullSidebar } = useSidebar();

  const fetchRoles = useCallback(async () => {
    setLoading(true);
    try {
      const response = await RolesService.getAll({
        page: currentPage,
        limit: itemsPerPage,
        search: debouncedSearchTerm,
        offset: offset || 0,
        filters: appliedFilters,
      });
      setRows(response.data?.data);
      setTotalPages(response?.data?.data?.totalPages);
      const backendPage = response?.data?.data?.currentPage;
      if (typeof backendPage === 'number' && backendPage !== currentPage) {
        setCurrentPage(backendPage);
      }
    } catch (error) {
      console.error('Error in fetching roles:', error.message);
      setAlert(true)
      setErrors(error.response?.data?.message || error.message)
    } finally {
      setLoading(false)
    }
  }, [currentPage, itemsPerPage, debouncedSearchTerm, offset, appliedFilters])

  useEffect(() => {
    fetchRoles();
  }, [appliedFilters, fetchRoles]);

  const handleUserData = (user) => {
    setUser(user);
  }
  const handleEditClick = (role) => {
    setShowEditModal(true);
    setSelectedRole(role)
  }
  const handleSave = async (data) => {
    try {
      const response = await RolesService.update(selectedRole.id, { data });
      if (response.status === 200) {
        setShowEditModal(false);
        setRows(prevRows => {
          const updatedRows = prevRows.map(role =>
            role.id === selectedRole.id ? {
              ...role,
              name: data?.name,
              label: data?.label,
              permissions: data?.permissions,
              modules: data?.modules
            } : role
          )
          return updatedRows;
        });
        toast.success(response?.data?.message || 'Role updated successfully!');
        setTimeout(() => {
          navigate('/role')
        }, 1000)
      }

    } catch (error) {
      console.error('Error in updating role', error);
      setAlert(true)
      setErrors(error)
    }
  }

  const handleClose = () => {
    setShowEditModal(false);
  }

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
    { name: 'name', placeholder: 'Name' },
    { name: 'label', placeholder: 'Label' },
  ];

  return (
    <>
      <SidebarContainer />
      <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 ">
              <PageHeader
                title="Role"
                module="role"
                user={user}
                buttons={[
                  {
                    label: "Create",
                    to: "create",
                    className: "btn btn-sm btn-primary"
                  }
                ]}
              />
              {alert && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                  <strong> {errors ?? ''}!</strong>
                  <button type="button" onClick={() => setAlert(false)} className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
              )}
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
                      handleEditClick={handleEditClick}
                      basePath="role"
                      showLimitedOptions={true}
                      offset={0}
                      showCheckboxes={false}
                    />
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
      <EditRoleModal data={selectedRole} show={showEditModal} handleSave={handleSave} handleClose={handleClose} />
    </>
  )
}

export default ListRole;