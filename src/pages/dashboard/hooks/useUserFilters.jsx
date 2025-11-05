import { useState, useCallback, useMemo } from "react";

export const useUserFilters = () => {
  const now = useMemo(() => new Date(), []);
  const [filters, setFilters] = useState({
    dateRange: { startDate: null, endDate: null },
    selectedUserId: '',
    actionRole: '',
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    chartType: 'bar',
    chartFrame: 'daily',
    selectedModule: '',
  });

  const [showFilters, setShowFilters] = useState(false);

  const resetFilters = useCallback(() => {
    setFilters({
      dateRange: { startDate: null, endDate: null },
      selectedUserId: '',
      actionRole: '',
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      chartType: 'bar',
      chartFrame: 'weekly',
      selectedModule: '',
      module: '',
    });
    setShowFilters(false);
  }, [now]);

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
