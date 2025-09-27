import { useLazyQuery, useMutation } from '@apollo/client/react';
import { GET_VENDOR, GET_VENDOR_FIELD_VALUES, GET_VENDORS } from '../../../../graphql/queries/vendorQueries';
import { CREATE_VENDOR, UPDATE_VENDOR, DELETE_VENDOR } from '../../../../graphql/mutations/vendorMutations';
import { Offset, PageLimit } from '../../../../utils/ConstantUtils';
import { useCallback, useState } from 'react';

const useVendorActions = (initialFilters = {}) => {

    const [search, setSearch] = useState("");
    const [filters, setFilters] = useState(initialFilters);
    const [sort, setSort] = useState({ by: "createdAt", order: "DESC" });
    const [pagination, setPagination] = useState({ page: 1, limit: 10 });

    const [getVendors, { data: vendors, loading: vendorsLoading, error: vendorsError, refetch, fetchMore }] = useLazyQuery (GET_VENDORS, {
        fetchPolicy: 'network-only',
        nextFetchPolicy: 'cache-first',
    });

    const [getVendor, { data: vendor, loading: vendorLoading, error: vendorError }] = useLazyQuery (GET_VENDOR, {
        fetchPolicy: 'network-only',
        nextFetchPolicy: 'cache-first',
    });

    const [getVendorFieldValues, { data: value, loading: vendorFieldValuesLoading, error: vendorFieldValuesError }] = useLazyQuery (GET_VENDOR_FIELD_VALUES, {
        fetchPolicy: 'network-only',
        nextFetchPolicy: 'cache-first',
    });
    const [createVendor, {data: createData, loading: createLoading, error: createError}] = useMutation(CREATE_VENDOR);

    const [updateVendor, {data: updateData, loading: updateLoading, error: updateError}] = useMutation(UPDATE_VENDOR);
    
    const [deleteVendor, {data: deleteData, loading: deleteLoading, error: deleteError}] = useMutation(DELETE_VENDOR); 

    const fetchVendors = useCallback(async(variables = {limit: PageLimit, offset: Offset, filter: {}, search: '', orderBy: sort.by, sortOrder: sort.order}) => {
        try {
            return await getVendors({variables});
        } catch (err) {
            if (err.name === "AbortError" || err.message?.includes("aborted")) {
                return;
            }
            console.error("Error fetching vendors:", err);
            throw err;
        }
    }, [getVendors, sort]);

    const fetchVendorById = useCallback( async(id) => {
        try {
            return await getVendor({variables: {id}});
        } catch (err) {
            if (err.name === "AbortError" || err.message?.includes("aborted")) {
                return;
            }
            console.error("Error fetching vendor by id:", err);
            throw err;
        }
    }, [getVendor])

    const fetchVendorFieldValues = useCallback(async(variables = {field: '', search: ''}) => {
        try{
            return await getVendorFieldValues({variables});
        }catch(err){
            if (err.name === "AbortError" || err.message?.includes("aborted")) {
                return;
            }
            console.error("Error fetching vendor fields value:", err);
            throw err;
        }
    }, [getVendorFieldValues])

    const addVendor = async(variables) => {
        try {
            return await createVendor({variables});
        } catch (err) {
            console.error("Error creating vendor:", err);
            throw err;
        }
    }
    const editVendor = async(variables) => {
        try {
            return await updateVendor({variables});
        } catch (err) {
            console.error("Error updating vendor:", err);
            throw err;
        }
    }
    const removeVendor = async(variables) => {
        try {
            return await deleteVendor({variables});
        } catch (err) {
            console.error("Error deleting vendor:", err);
            throw err;
        }
    }

    const onSearch = useCallback((value) => {
        setSearch(value);
        setPagination((pagination) => ({ ...pagination, page: 1 }));
    }, []);
    const onFilter = useCallback((newFilters) => {
        console.log("New Filters ", newFilters)
        setFilters(newFilters);
        setPagination((pagination) => ({ ...pagination, page: 1 }));
    }, []);
    const onSort = useCallback((sortBy, sortOrder) => {
        setSort({ by: sortBy, order: sortOrder });
    }, []);
    const onPageChange = useCallback((newPage) => {
        setPagination((pagination) => ({ ...pagination, page: newPage }));
    }, []);
    const onLimitChange = useCallback((newLimit) => {
        setPagination((pagination) => ({ ...pagination, limit: newLimit, page: 1 }));
    }, []);

    return {
        // All Vendors
        vendors: vendors?.vendors?.data ?? [],
        total: vendors?.vendors?.total ?? 0,
        filtered: vendors?.vendors?.filtered ?? 0,
        pages: vendors?.vendors?.pages ?? 0,
        limit: vendors?.vendors?.limit ?? pagination.limit,
        currentPage: vendors?.vendors?.current ?? pagination.page,
        hasNextPage: vendors?.vendors?.hasNextPage ?? false,
        hasPrevPage: vendors?.vendors?.hasPrevPage ?? false,
        vendorsLoading,
        vendorsError,
        refetch,
        fetchMore,
        fetchVendors,
        search,
        onSearch,
        filters,
        onFilter,
        sort,
        onSort,
        pagination,
        onPageChange,
        onLimitChange,
        // Single Vendor
        vendor: vendor ? vendor.vendor : null,
        vendorLoading,
        vendorError,
        fetchVendorById,
        //Get Vedno Field Values
        value: value ?? null,
        fetchVendorFieldValues,
        // Create Vendor
        createData,
        createLoading,
        createError,
        addVendor,
        // Update Vendor
        updateData,
        updateLoading,
        updateError,
        editVendor,
        // Delete Vendor
        deleteData,
        deleteLoading,
        deleteError,
        removeVendor,
        
    }
}
export default useVendorActions;