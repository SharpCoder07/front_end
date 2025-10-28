import { useState, useCallback } from "react";

export const useUserFilters = () => {
  const [filters, setFilters] = useState({
    dateRange: { startDate: null, endDate: null },
    selectedUserId: '',
    actionRole: '',
    selectedModule: '',
  });

  const [showFilters, setShowFilters] = useState(false);

  const resetFilters = useCallback(() => {
    setFilters({
      dateRange: { startDate: null, endDate: null },
      selectedUserId: '',
      actionRole: '',
      selectedModule: '',
    });
    setShowFilters(false);
  }, []);

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const applyDateRange = useCallback((startDate, endDate) => {
    setFilters((prev) => ({
      ...prev,
      dateRange: { startDate, endDate },
    }));
  }, []);

  return {
    filters,
    setFilters,
    showFilters,
    setShowFilters,
    resetFilters,
    updateFilter,
    applyDateRange,
  };
};
