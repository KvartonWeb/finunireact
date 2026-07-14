function Pagination({ page, totalPages, onPageChange, disabled = false }) {
  if (totalPages <= 1) return null

  // show a few pages around the current one
  let start = Math.max(1, page - 2)
  let end = Math.min(totalPages, page + 2)

  if (page <= 3) {
    start = 1
    end = Math.min(totalPages, 5)
  }
  if (page >= totalPages - 2) {
    start = Math.max(1, totalPages - 4)
    end = totalPages
  }

  const pages = []
  for (let i = start; i <= end; i++) pages.push(i)

  return (
    <nav className="pagination">
      <button
        type="button"
        className="pagination-btn"
        onClick={() => onPageChange(page - 1)}
        disabled={disabled || page <= 1}
      >
        Previous
      </button>

      <div className="pagination-pages">
        {start > 1 && (
          <>
            <button
              type="button"
              className="pagination-page"
              onClick={() => onPageChange(1)}
              disabled={disabled}
            >
              1
            </button>
            {start > 2 && <span className="pagination-ellipsis">...</span>}
          </>
        )}

        {pages.map((n) => (
          <button
            key={n}
            type="button"
            className={`pagination-page ${page === n ? "active" : ""}`}
            onClick={() => onPageChange(n)}
            disabled={disabled}
          >
            {n}
          </button>
        ))}

        {end < totalPages && (
          <>
            {end < totalPages - 1 && (
              <span className="pagination-ellipsis">...</span>
            )}
            <button
              type="button"
              className="pagination-page"
              onClick={() => onPageChange(totalPages)}
              disabled={disabled}
            >
              {totalPages}
            </button>
          </>
        )}
      </div>

      <button
        type="button"
        className="pagination-btn"
        onClick={() => onPageChange(page + 1)}
        disabled={disabled || page >= totalPages}
      >
        Next
      </button>
    </nav>
  )
}

export default Pagination
