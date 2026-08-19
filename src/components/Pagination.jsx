import React from 'react'

const getPageNumbers = (currentPage, totalPages) => {
  const arround = 1;
  const range = [];
  const pages = [];

  for (let i = Math.max(2, currentPage - arround); i <= Math.min(totalPages - 1, currentPage + arround);i++) {
     console.log(i);
     
    range.push(i);
  }

  pages.push(1);
  if (range[0] > 2) pages.push('...');
  pages.push(...range);
  if (range[range.length - 1] < totalPages - 1) pages.push('...');
  if (totalPages > 1) pages.push(totalPages);

  return pages;
}

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <div className="pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="pagination-btn"
      >
        Prev
      </button>

      {pageNumbers.map((page, i) =>
        page === '...' ? (
          <span key={`ellipsis-${i}`} className="pagination-ellipsis">
            &hellip;
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`pagination-btn ${page === currentPage ? 'active' : ''}`}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="pagination-btn"
      >
        Next
      </button>
    </div>
  )
}

export default Pagination
