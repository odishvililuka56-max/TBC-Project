function EmptyState({ searchQuery, statusFilter, categoryFilter, onReset }) {
  const hasFilters = Boolean(searchQuery || statusFilter || categoryFilter)

  return (
    <div className="mx-auto my-8 max-w-lg rounded-2xl border border-slate-800 bg-slate-900/75 p-8 text-center shadow-lg">
      <div
        className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
        aria-hidden="true"
      >
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          <path d="M8.5 11h5" strokeLinecap="round" />
        </svg>
      </div>

      <h2 className="text-lg font-bold text-white">
        პროდუქტები ვერ მოიძებნა
      </h2>
      <p className="mt-2 text-sm text-slate-400">
        {hasFilters
          ? 'მითითებული ძებნისა და ფილტრების კომბინაციით შედეგი არ დაფიქსირდა. სცადეთ სხვა პარამეტრები.'
          : 'ამ დროისთვის პროდუქტები ხელმისაწვდომი არ არის.'}
      </p>

      {hasFilters && (
        <button
          type="button"
          onClick={onReset}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 focus:ring-2 focus:ring-emerald-300 focus:ring-offset-2 focus:ring-offset-slate-950 focus:outline-none"
        >
          ძებნისა და ფილტრების გასუფთავება
        </button>
      )}
    </div>
  )
}

export default EmptyState
