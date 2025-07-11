import { useCallback, useEffect, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom';
import FieldVisitService from '../../services/FieldVisitService';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import { FaRegEdit } from 'react-icons/fa';
import ViewCard from '../../components/viewcard/ViewCard';
import RecentActivity from '../../components/RecentActivity';
import { DateFormat } from '../../utils/DateFormat';
import { useNavigate, useLocation } from "react-router-dom";
import ListExpense from '../../components/ListExpense';


const ViewFieldVisit = () => {
    const { id } = useParams();
    const [user, setUser] = useState({});
    const hasAccess = user?.is_super_admin || (user?.roles?.some(role => role.name.toLowerCase().trim() === "admin"));
    const [showRecentActivity, setShowRecentActivity] = useState(false);
    const handleShowRecentActivity = () => setShowRecentActivity(true);
    const [fieldVisitData, setFieldVisitData] = useState({});
    const type = "field_visit";
    const navigate = useNavigate();
    const location = useLocation();

    const handleBack = () => {
        const filters = location.state?.filters || {};
        const page = location.state?.page || 1;
        const search = location.state?.search || '';
        const from = location.state?.from; // default if no state
       if (from) {
         navigate(from, {
            state: {
                filters,
                page,
                search,
            },
        });
       } else {
        navigate(-1);
       }
        console.log("Back button clicked, navigating to:", from);
    };

    const fetchFieldVisit = useCallback(async () => {
        try {
            const response = await FieldVisitService.get(id);
            if (response.status === 200) {
                console.log(response.data);
                setFieldVisitData(response?.data?.data);
            }
        } catch (error) {
            
        }
    },[id]);

    useEffect(() => {
        fetchFieldVisit();
    },[fetchFieldVisit]);

    const handleUserData = (user) => {
        setUser(user);
    }

    const fields = [
        {  label: 'Company', key: 'customer', render: (customer) => customer?.company || 'N/A' },
        {  label: 'Origin', key: 'origin' },
        {  label: 'Purpose', key: 'purpose' },
        {  label: 'Destination', key: 'destination' },
        {  label: 'Status', key: 'status' },
        {  label: 'Contact Person Name', key: 'contact_person_name' },
        {  label: 'Contact Person Number', key: 'contact_person_number' },
        {  label: 'Contact Person Email', key: 'contact_person_email' },
        {  label: 'Visit Date', key: 'visit_date', render: (visit_date) => DateFormat(visit_date) },
        {  label: 'Created By', key: 'createdBy', render: (createdBy) => createdBy?.name || 'N/A' },
        {  label: 'Assigned By', key: 'assignedBy', render: (assignedBy) => assignedBy?.name || 'N/A' },
        { label: 'Assigned To', key: 'assignedTo', render: (assignedTo) => assignedTo?.name || 'N/A' },
    ]

  return (
   <>
   <AppSidebar />
    <div className="main-content">
        <AppHeader userData={handleUserData} />
         <div className="container-fluid">
                    <div className="row">
                        <PageHeader
                            title='Field Visit'
                            user={user}
                            module='field_visit'
                            button_label="Log a Call"
                            button_label1="Assign"
                            button_label2={hasAccess ? "Recent Activity" : null}
                            button_label4="Back"
                            // buttonAttributes={{ onClick: handleShowCallLogModal }}
                            // buttonAttributes1={{ onClick: handleShowAssignModal }}
                            buttonAttributes2={{onClick: handleShowRecentActivity}}
                            buttonAttributes4={{ onClick: handleBack }}
                            className="btn btn-sm btn-primary me-2"
                            className1="btn btn-sm btn-info"
                            className2={hasAccess ? "btn btn-sm btn-secondary ms-2" : null}
                            className3="btn btn-sm btn-primary ms-2"
                            className4="btn btn-sm btn-primary ms-2"
                            // link_to3="/field-visits"
                        />
                        <div className="container card p-3">
                            <div>
                                <NavLink className='float-end pb-4' to={`/field-visits/${id}/edit`}>
                                    <FaRegEdit size={20} />
                                </NavLink>
                            </div>
                            <div className="row">
                                <ViewCard data={fieldVisitData} 
                                fields={fields} />
                                
                                <RecentActivity 
                                type={type}
                                show={showRecentActivity}
                                onHide={() => setShowRecentActivity(false)}
                                /> 
                            </div>
                            {/* <LogsTable allCallLogs={allCallLogs} /> */}
                            <ListExpense expenses={fieldVisitData?.visitExpenses} />
                        </div>
                    </div>
                </div>
    </div>
   </>
  )
}

export default ViewFieldVisit