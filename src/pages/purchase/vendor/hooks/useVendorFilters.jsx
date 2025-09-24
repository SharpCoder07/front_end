import { useMemo, useState } from "react";
import { Page, PageLimit } from "../../../../utils/ConstantUtils";

const useVendorFilters = (totalRecords = 0) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState({});
  const [sortBy, setSortBy] = useState({ field: "createdAt", order: "DESC" });
  const [page, setPage] = useState(Page);
  const [limit, setLimit] = useState(PageLimit);

  const offset = useMemo(() => (page - 1) * limit, [page, limit]);
  const totalPages = useMemo(() => Math.ceil(totalRecords / limit) || 1, [totalRecords, limit]);
  const hasNextPage = useMemo(() => page < totalPages, [page, totalPages]);
  const hasPreviousPage = useMemo(() => page > 1, [page]);


  return {
    search,
    setSearch,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    page,
    setPage,
    limit,
    setLimit,
    offset,
    totalPages,
    hasNextPage,
    hasPreviousPage,
  };

};

export default useVendorFilters;