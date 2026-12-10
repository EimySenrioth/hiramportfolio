import { useMemo, useState } from 'react';

const DEFAULT_ITEMS_PER_PAGE = 10; // Matriz 5 columnas x 2 filas

export function useProjectPagination(projects = [], itemsPerPage = DEFAULT_ITEMS_PER_PAGE) {
  const [currentPage, setCurrentPage] = useState(0);

  const totalPages = Math.max(1, Math.ceil(projects.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages - 1);

  const visibleProjects = useMemo(() => {
    const start = safePage * itemsPerPage;
    return projects.slice(start, start + itemsPerPage);
  }, [projects, safePage, itemsPerPage]);

  const handlePrevPage = () => {
    setCurrentPage((prev) => (prev <= 0 ? totalPages - 1 : prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => (prev >= totalPages - 1 ? 0 : prev + 1));
  };

  return {
    visibleProjects,
    currentPage: safePage,
    totalPages,
    handlePrevPage,
    handleNextPage,
  };
}
