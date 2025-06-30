import { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { getUrlParams } from '../utils/UrlParams';

const usePreservedFilters = (defaultPath = "") => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { page: initialPage, filters: initialFilters } = getUrlParams();
  const [appliedFilters, setAppliedFilters] = useState(initialFilters || {});
  const [currentPage, setCurrentPage] = useState(initialPage || Number(searchParams.get("page")) || 1);
  const [searchTerm, setSearchTerm] = useState((searchParams.get("search") || "").trim());

  // Restore from location.state (used when coming back from detail page)
  useEffect(() => {
    if (location.state?.filters) {
      setAppliedFilters(location.state.filters);
      setCurrentPage(location.state.page || 1);
      setSearchTerm(location.state.search || "");

      // Clean up state after applying
      navigate(location.pathname, { replace: true });
    }
  }, [location.pathname, location.state, navigate]);

  // Handle filter submit
  const handleFilterSubmit = (newFilters) => {
    setAppliedFilters(newFilters);
    setCurrentPage(1); // reset page
    const params = new URLSearchParams({
      ...newFilters,
      page: 1,
      search: searchTerm || "",
    });
    setSearchParams(params);
  };

  return {
    appliedFilters,
    currentPage,
    searchTerm,
    setSearchTerm,
    setCurrentPage,
    setAppliedFilters,
    handleFilterSubmit,
    searchParams,
    setSearchParams,
  };
};

export default usePreservedFilters;
