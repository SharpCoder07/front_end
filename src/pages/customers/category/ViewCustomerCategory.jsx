import React, { useEffect, useState } from 'react'
import SidebarContainer from '../../../components/Sidebars/SidebarContainer'
import AppHeader from '../../../components/AppHeader'
import PageHeader from '../../../components/PageHeader'
import { NavLink, useParams } from 'react-router-dom'
import { FaRegEdit } from 'react-icons/fa'
import ViewCard from '../../../components/viewcard/ViewCard'
import { useSidebar } from '../../../contexts/SidebarContext'
import CustomerCategoryService from '../../../services/CustomerCategoryService'
import { useNavigate } from "react-router-dom";


const ViewCustomerCategory = () => {
    const [user, setUser] = useState('');
    const { showFullSidebar } = useSidebar();
    const { id } = useParams();
    const [category, setCategory] = useState(null);
    const navigate = useNavigate();


    const fetchCustomerCategory = async (id) => {
        try {
            const res = await CustomerCategoryService.get(id);
            if (res.status === 200) {
                setCategory(res?.data?.data);
            }
        } catch (error) {
            console.error("Error in fetch customer category in view-customer-category:", error);
        }
    }

    useEffect(() => {
        fetchCustomerCategory(id);
    }, [id]);

    const handleUserData = (user) => {
        setUser(user);
    }

    const handleBack = () => {
        navigate(-1)
    };

    const fields = [
        { label: 'Name', key: 'name' },
        { label: 'Parent', key: 'parent', render: (parent) => parent?.name || 'N/A' },
    ]
    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row">
                        <PageHeader
                            title='Customer Category'
                            user={user}
                            module='customer-category'
                            button_label4="Back"
                            buttonAttributes4={{ onClick: handleBack }}
                            className4="btn btn-sm btn-primary ms-2"
                        />
                        <div className="container card p-3">
                            <div>
                                <NavLink className='float-end pb-4' to={`/customer-categories/${id}/edit`}>
                                    <FaRegEdit size={20} />
                                </NavLink>
                            </div>
                            <div className="row">
                                <ViewCard data={category}
                                    fields={fields} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ViewCustomerCategory