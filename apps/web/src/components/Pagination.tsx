'use client';

import React from 'react';
import { PaginationMeta } from '@/types';

interface PaginationProps {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

export const Pagination: React.FC<PaginationProps> = ({
  meta,
  onPageChange,
  isLoading = false,
}) => {
  const { page, pageSize, total, totalPages } = meta;
  const startItem = (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, total);

  const generatePageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    const halfVisible = Math.floor(maxVisible / 2);

    let startPage = Math.max(1, page - halfVisible);
    let endPage = Math.min(totalPages, page + halfVisible);

    if (endPage - startPage < maxVisible - 1) {
      if (startPage === 1) {
        endPage = Math.min(totalPages, startPage + maxVisible - 1);
      } else {
        startPage = Math.max(1, endPage - maxVisible + 1);
      }
    }

    if (startPage > 1) {
      pages.push(1);
      if (startPage > 2) {
        pages.push('...');
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push('...');
      }
      pages.push(totalPages);
    }

    return pages;
  };

  const pageNumbers = generatePageNumbers();

  return (
    <div className="pagination">
      <div className="pagination-buttons">
        <button
          className={`pg-btn ${page === 1 ? 'disabled' : ''}`}
          onClick={() => onPageChange(1)}
          disabled={isLoading || page === 1}
          title="First page"
        >
          <i className="fa-solid fa-angles-left"></i>
        </button>

        <button
          className={`pg-btn ${page === 1 ? 'disabled' : ''}`}
          onClick={() => onPageChange(page - 1)}
          disabled={isLoading || page === 1}
          title="Previous page"
        >
          <i className="fa-solid fa-angle-left"></i>
        </button>

        {pageNumbers.map((pageNum, index) => {
          if (pageNum === '...') {
            return (
              <span key={`ellipsis-${index}`} className="pg-ellipsis">
                …
              </span>
            );
          }

          return (
            <button
              key={pageNum}
              className={`pg-btn ${pageNum === page ? 'active' : ''}`}
              onClick={() => typeof pageNum === 'number' && onPageChange(pageNum)}
              disabled={isLoading || pageNum === page}
            >
              {pageNum}
            </button>
          );
        })}

        <button
          className={`pg-btn ${page === totalPages ? 'disabled' : ''}`}
          onClick={() => onPageChange(page + 1)}
          disabled={isLoading || page === totalPages}
          title="Next page"
        >
          <i className="fa-solid fa-angle-right"></i>
        </button>

        <button
          className={`pg-btn ${page === totalPages ? 'disabled' : ''}`}
          onClick={() => onPageChange(totalPages)}
          disabled={isLoading || page === totalPages}
          title="Last page"
        >
          <i className="fa-solid fa-angles-right"></i>
        </button>
      </div>

      <div className="pagination-info">
        Showing {startItem} to {endItem} of {total} users
      </div>
    </div>
  );
};
