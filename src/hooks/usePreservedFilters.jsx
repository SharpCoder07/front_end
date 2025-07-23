import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { getUrlParams } from '../utils/UrlParams';
import { PageLimit } from "../utils/ConstantUtils";

const usePreservedFilters = (defaultPath = "") => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { page: initialPage, filters: initialFilters } = getUrlParams();
  const [appliedFilters, setAppliedFilters] = useState(initialFilters || {});
  const [currentPage, setPageInternal] = useState(initialPage || Number(searchParams.get("page")) || 1);
  const [searchTerm, setSearchTerm] = useState((searchParams.get("search") || "").trim());
  const [isReady, setIsReady] = useState(false);

  const setCurrentPage = useCallback((page) => {
    setPageInternal(page);
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page);
    const limit = Number(searchParams.get("limit")) || PageLimit;
    params.set("offset", (page - 1) * limit);
    setSearchParams(params);
  }, [searchParams, setSearchParams]);

  // Restore from location.state (used when coming back from detail page)
  useEffect(() => {
    if (location.state?.filters) {
      setAppliedFilters(location.state.filters);
      setCurrentPage(location.state.page || 1);
      setSearchTerm(location.state.search || "");

      // Clean up state after applying
      navigate(location.pathname, { replace: true });
      setIsReady(true);

    } else {
      setIsReady(true);
    }
  }, [location.pathname, location.state, navigate, setCurrentPage]);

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
    isReady
  };
};

export default usePreservedFilters;
