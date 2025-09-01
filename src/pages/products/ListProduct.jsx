import AppHeader from "../../components/AppHeader"
import PageHeader from "../../components/PageHeader"
import ProductService from "../../services/ProductService"
import { useEffect, useState, useCallback } from "react"
import { toast } from "react-toastify"
import ViewProductModal from "./ViewProductModal"
import ImportFile from "../../modals/ImportFile"
import Pagination from '../../components/Pagination';
import CommonTable from '../../components/CommonTable';
import Filters from '../../components/Filters';
import UseDebounce from '../../hooks/UseDebounce';
import { PageLimit } from '../../utils/ConstantUtils';
import { DebounceDelay } from '../../utils/ConstantUtils'
import ConfirmModal from "../../modals/ConfirmModal"
import ChangeCategory from "../../modals/ChangeCategory"
import { useForm } from "react-hook-form"
import CategoryService from "../../services/CategoryService"
import usePreservedFilters from '../../hooks/usePreservedFilters';
import { productStatusOptions } from '../../utils/OptionUtils';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import DateRange from '../../components/DateRange';
import { MdClose } from "react-icons/md";

const ListProduct = () => {
    const { appliedFilters, currentPage, setCurrentPage, searchTerm, setSearchTerm, handleFilterSubmit } = usePreservedFilters("/field-visits");
    const [totalPages, setTotalPages] = useState(1);
    const pageLimit = PageLimit;
    const [itemsPerPage, setPageLimit] = useState(pageLimit);
    const offset = (currentPage - 1) * itemsPerPage;
    const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
    const [superAdmin, setSuperAdmin] = useState(false);
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const { formState: { errors }, control, handleSubmit } = useForm();
    const [categoryList, setCategoryList] = useState([]);
    const columns = [
        { Header: '', accessor: '', sample: 'Sample Data' },
        { Header: '#', accessor: 'id', sample: 'Sample Data' },
        { Header: 'Name', accessor: 'name', sample: 'Sample Data', redirect: 'toEdit' },
        { Header: 'Category', accessor: 'category.name', sample: 'Sample Data' },
        { Header: 'Type', accessor: 'type', sample: 'Sample Data' },
        { Header: 'HSN/SAC', accessor: 'identification_code', sample: 'Sample Data' },
        { Header: 'SKU', accessor: 'sku', sample: 'Sample Data' },
        { Header: 'Status', accessor: 'status', sample: 'Sample Data' },
        { Header: 'Qty', accessor: 'quantity', sample: 'Sample Data' },
        { Header: 'Display Price', accessor: 'display_price', sample: 'Sample Data' },
        { Header: 'Selling Price', accessor: 'selling_price', sample: 'Sample Data' },
        { Header: 'In Stock', accessor: 'in_stock', sample: 'Sample Data' },
        { Header: 'Action', accessor: 'action', sample: 'Sample Data', buttons: ['view', 'delete'], },

    ];
    const [selectedRows, setSelectedRows] = useState([]);
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState({});
    const [showImportModal, setShowImportModal] = useState(false);
    const [user, setUser] = useState({});
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showViewModal, setShowViewModal] = useState(false);
    const { showFullSidebar } = useSidebar();
    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
    const handleUserData = (user) => {
        setUser(user);
        setSuperAdmin(user?.is_super_admin || false);
    }

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        try {
            const params = {
                limit: itemsPerPage,
                search: debouncedSearchTerm,
                offset: offset,
                filters: appliedFilters
            };

            // If date range selected, merge it into filters
            if (dateRange.startDate && dateRange.endDate) {
                params.filters["filters[start_date]"] = dateRange.startDate;
                params.filters["filters[end_date]"] = dateRange.endDate;
            } else {
                delete params.filters["filters[start_date]"];
                delete params.filters["filters[end_date]"];
            }

            const products = await ProductService.getAll(params);
            if (products.status === 200 && products.data.success) {
                await fetchCategoryList();
                setRows(products?.data?.data?.products);
                setTotalPages(products?.data?.data?.totalPages);
                setCurrentPage(products?.data?.data?.currentPage);
            } else {
                console.error('Error in fetching products data:', products);
            }
        } catch (error) {
            console.error("Error in fetching products", error)
            toast.error(error?.response?.data?.message || error?.message);
        } finally {
            setLoading(false);
        }
    }, [itemsPerPage, debouncedSearchTerm, offset, appliedFilters, setCurrentPage, dateRange.startDate, dateRange.endDate]);

    useEffect(() => {
        fetchProducts()
    }, [appliedFilters, fetchProducts, dateRange, setCurrentPage])

    const handleResetDateRange = () => {
        setDateRange({ startDate: null, endDate: null });
    };

    const handleClose = () => {
        setShowViewModal(false);
    }
    const handleSave = async (data) => {
        try {
            const response = await ProductService.update(selectedProduct.id, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                fetchProducts();
            }
            setShowViewModal(false);
        } catch (error) {
            console.error("Error in updating product", error)
            toast.error(error?.response?.data?.message || error?.message);
        }
    }
    const handleButtonClick = () => {
        setShowImportModal(true);
    };
    const handleImport = (file) => {
        setShowImportModal(false);
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const handleItemsPerPageChange = (e) => {
        setCurrentPage(1);
        setPageLimit(e.target.value);
    };

    const onSubmitImport = async (data) => {
        setLoading(true);
        try {
            const response = await ProductService.import(data);
            if (response.status === 201) {
                toast.success(response?.data?.message);
                fetchProducts();
            }
            setShowImportModal(false);
        } catch (error) {
            setLoading(false);
            console.error("Error in updating product", error)
            toast.error(error?.response?.data?.message || error?.message);
        } finally {
            setLoading(false);
        }
    }


    const filterFields = [
        { name: 'name', placeholder: 'Name', Dropdown: "yes" },
        { name: 'category_id', placeholder: 'Category', Dropdown: "yes" },
        { name: 'type', placeholder: 'Type', Dropdown: "yes" },
        { name: 'identification_code', placeholder: 'ID Code', Dropdown: "yes" },
        { name: 'sku', placeholder: 'SKU', Dropdown: "yes" },
        { name: 'quantity', placeholder: 'Quantity', Dropdown: "yes" },
        { name: 'display_price', placeholder: 'Display Price', Dropdown: "yes" },
        { name: 'selling_price', placeholder: 'Selling Price', Dropdown: "yes" },
        { name: 'weight', placeholder: 'Weight', Dropdown: "yes" },
        { name: 'status', placeholder: 'Status', Dropdown: "yes" },
        // { name: 'start_date', placeholder: 'Start Date', DateDropdown: "yes" },
        // { name: 'end_date', placeholder: 'End Date', DateDropdown: "yes" },
    ];

    const handleDelete = async (product) => {
        setShowConfirmModal(true);
        setSelectedProduct(product);
    }
    const onDelete = async (id) => {
        setLoading(true);
        try {
            const response = await ProductService.delete(id);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                fetchProducts();
            }
            setShowConfirmModal(false);
        } catch (error) {
            setLoading(false);
            console.error("Error in updating product", error)
            toast.error(error?.response?.data?.message || error?.message);
        } finally {
            setLoading(false);
        }
    }
    const updateProductInRows = (updatedProducts) => {
        setRows(prevRows =>
            prevRows.map(row => {
                const updated = updatedProducts.find(p => p.id === row.id);
                return updated ? { ...row, ...updated } : row;
            })
        );
    };
    const onSubmit = async (data) => {

        try {
            if (selectedRows.length > 0) {
                const requestBody = {
                    data: {
                        category_id: data.category_id.value,
                        product_ids: selectedRows,
                    }
                };
                const response = await ProductService.changeCategory(requestBody);

                if (response.status === 200) {
                    updateProductInRows(response.data.data);
                } else {
                    toast.error(`Failed to change category of product`);
                }

                toast.success('Product(s) category changed successfully');
                handleCloseCategoryModal();
            } else {
                toast.error('Please select at least one product to change category');
            }

        } catch (error) {
            console.error("Error in changing category", error);
            toast.error(error?.response?.data?.message || error?.message);
        }
    };
    const handleViewClick = async (product) => {
        try {
            if (!product.id) return;
            const response = await ProductService.get(product.id);
            if (response.status === 200) {
                setSelectedProduct(response?.data?.data);
                setShowViewModal(true);
            }
        } catch (error) {
            console.error("Error in fetching product detail", error)
            toast.error(error?.response?.data?.message || error?.message);
        }
    }

    const fetchCategoryList = async () => {
        try {
            const response = await CategoryService.listAll();
            const formattedList = response.data.data.map(category => ({
                value: category.id,
                label: category.name + ' - ' + category.type,
            }));
            setCategoryList(formattedList);
        } catch (err) {
            console.error('Failed to load category list:', err);
            toast.error(err?.response?.data?.message || err?.message || 'Failed to load category list');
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
    const handleSelectAllChange = async (e) => {
        const isChecked = e.target.checked;
        if (isChecked && rows.length > 0) {
            setSelectedRows(rows.map(row => row.id));
        } else {
            setSelectedRows([]);
        }
    };
    const handleShowCateogoryModal = (leadIds) => {
        setSelectedRows(leadIds);
        setShowCategoryModal(true);
    }
    const handleCloseCategoryModal = () => {
        setShowCategoryModal(false);
        setSelectedRows([]);
    };

    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader
                                title="Product"
                                user={user}
                                module="product"
                                buttons={[
                                    {
                                        label: "Create",
                                        to: "/products/create",
                                        className: "btn btn-sm btn-primary me-2"
                                    },
                                    {
                                        label: "Import Data",
                                        className: "btn btn-sm btn-secondary",
                                        attributes: { onClick: handleButtonClick }
                                    }
                                ]}
                                extraButtons={
                                    Array.isArray(selectedRows) &&
                                    selectedRows.length >= 1 &&
                                    selectedRows.length <= rows.length && (
                                        <button
                                            className="btn btn-sm btn-danger me-2"
                                            onClick={() => {
                                                if (handleShowCateogoryModal) {
                                                    handleShowCateogoryModal(selectedRows);
                                                }
                                            }}
                                        >
                                            Change Category
                                        </button>
                                    )
                                }
                            />
                            <div className="tab-content">
                                <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                                    <div className="card">
                                        <div className="d-md-none mb-3 d-flex">
                                            <DateRange value={dateRange} onDateChange={setDateRange} />
                                            {dateRange?.startDate && dateRange?.endDate && (
                                                <MdClose
                                                    size={30}
                                                    className="text-danger custom-cursor-pointer"
                                                    title="Reset Date Range"
                                                    onClick={handleResetDateRange}
                                                />
                                            )}
                                        </div>
                                        <div className="card-header">
                                            <div className="row align-items-center">
                                                <div className="col-12 col-md-4 d-none d-md-block">
                                                    <div className="d-flex align-items-center">
                                                        <label className="me-2 mb-0 fw-bold text-secondary">Duration </label>
                                                        <DateRange value={dateRange} onDateChange={setDateRange} />
                                                        {dateRange?.startDate && dateRange?.endDate && (
                                                            <MdClose
                                                                size={30}
                                                                className="text-danger custom-cursor-pointer"
                                                                title="Reset Date Range"
                                                                onClick={handleResetDateRange}
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="col">
                                                    <div className="input-group input-group-flush input-group-merge input-group-reverse">
                                                        <input
                                                            className="form-control list-search border border-light ps-2"
                                                            type="search"
                                                            placeholder="Start typing to search"
                                                            value={searchTerm}
                                                            onChange={handleSearchChange}
                                                        />
                                                        <span className="input-group-text bg-light">
                                                            <i className="fe fe-search ps-3" />
                                                        </span>
                                                    </div>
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
                                                    <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} getFilterService={ProductService.getProductFilter} />
                                                </div>
                                            </div>
                                        </div>
                                        {/* Common Table component*/}
                                        <CommonTable
                                            loading={loading}
                                            rows={rows}
                                            columns={columns}
                                            onSelectAllChange={handleSelectAllChange}
                                            selectedRows={selectedRows}
                                            setSelectedRows={setSelectedRows}
                                            onCheckboxChange={handleCheckboxChange}
                                            basePath="products"
                                            showLimitedOptions={true}
                                            offset={offset}
                                            showCheckboxes={true}
                                            handleDelete={handleDelete}
                                            handleView={handleViewClick}
                                            superAdmin={superAdmin}
                                            appliedFilters={appliedFilters}
                                            currentPage={currentPage}
                                            searchTerm={debouncedSearchTerm}
                                            statusOptions={productStatusOptions}
                                        />
                                        {/* Pagination Component */}
                                        <Pagination
                                            currentPage={currentPage}
                                            totalPages={totalPages}
                                            setCurrentPage={setCurrentPage}
                                        />
                                        <ChangeCategory
                                            show={showCategoryModal}
                                            handleClose={handleCloseCategoryModal}
                                            handleSubmit={handleSubmit}
                                            control={control}
                                            categoryList={categoryList}
                                            onSubmit={onSubmit}
                                            errors={errors}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {showViewModal && (
                <ViewProductModal
                    data={selectedProduct}
                    show={showViewModal}
                    handleClose={handleClose}
                    handleSave={handleSave} />
            )}

            {showImportModal && (
                <ImportFile
                    show={showImportModal}
                    handleClose={() => setShowImportModal(false)}
                    handleImport={handleImport}
                    onSubmitImport={onSubmitImport}
                />
            )}
            {showConfirmModal && (
                <ConfirmModal
                    show={showConfirmModal}
                    onCancel={() => setShowConfirmModal(false)}
                    onConfirm={onDelete}
                    title="Delete Product"
                    id={selectedProduct.id}
                    content={`Are you sure you want to delete the product "${selectedProduct.name}"?`}
                    type={'product'}
                />
            )}
        </>
    )
}

export default ListProduct