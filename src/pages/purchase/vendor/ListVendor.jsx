import { useState } from "react"
import AppHeader from "../../../components/AppHeader"
import PageHeader from "../../../components/PageHeader";
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../../contexts/SidebarContext';

const ListVendor = () => {
    const [user, setUser] = useState(null);
    const { showFullSidebar } = useSidebar();
    const handleUserData = (data) => {
        setUser(data);
    }

    return (
        <>
                <SidebarContainer />
                <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader 
                                title={"Vendors"}
                                user={user}
                                module="vendor"
                                button_label={"Create"}
                                link_to={"/create"}
                                className={"btn btn-sm btn-primary me-2"}

                            />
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
                                                {/* <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} getFilterService={ProfilingService.getProfilingFilter} /> */}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
export default ListVendor;