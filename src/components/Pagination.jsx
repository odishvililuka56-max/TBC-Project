function Pagination({
  currentPage,
  totalPages,
  totalCount,
  hasPrev,
  hasNext,
  isLoading,
  onPageChange,
}) {
  if (totalPages <= 0) {
    return null
  }

  const isPrevDisabled = !hasPrev || currentPage <= 1 || isLoading
  const isNextDisabled = !hasNext || currentPage >= totalPages || isLoading

  return (
    <nav
      aria-label="გვერდების ნავიგაცია"
      className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/70 px-5 py-4 sm:flex-row"
    >
      <p className="text-xs text-slate-400 sm:text-sm">
        სულ ნაპოვნია{' '}
        <span className="font-semibold text-white">{totalCount}</span>{' '}
        პროდუქტი
      </p>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={isPrevDisabled}
          aria-label="წინა გვერდზე გადასვლა"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/90 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-emerald-500/40 hover:bg-slate-800 focus:ring-2 focus:ring-emerald-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-700"
        >
          <span aria-hidden="true">←</span>
          <span>წინა</span>
        </button>

        <div
          className="rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2 text-sm font-medium text-slate-200"
          aria-current="page"
        >
          გვერდი{' '}
          <span className="font-bold text-emerald-400">{currentPage}</span> /{' '}
          <span className="text-slate-300">{totalPages}</span>
        </div>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={isNextDisabled}
          aria-label="შემდეგ გვერდზე გადასვლა"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/90 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-emerald-500/40 hover:bg-slate-800 focus:ring-2 focus:ring-emerald-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-700"
        >
          <span>შემდეგი</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </nav>
  )
}

export default Pagination
