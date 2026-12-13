import { useEffect, useMemo, useState } from 'react';

const DESKTOP_ITEMS_PER_PAGE = 10; // Matriz 5 columnas x 2 filas
const MOBILE_ITEMS_PER_PAGE = 6; // Matriz 2 columnas x 3 filas
const MOBILE_MEDIA_QUERY = '(max-width: 640px)';

export function useProjectPagination(projects = [], customItemsPerPage) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia(MOBILE_MEDIA_QUERY).matches
      : false,
  );
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia(MOBILE_MEDIA_QUERY);
    const onChange = (event) => setIsMobile(event.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const itemsPerPage =
    customItemsPerPage ??
    (isMobile ? MOBILE_ITEMS_PER_PAGE : DESKTOP_ITEMS_PER_PAGE);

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
