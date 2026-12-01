function Navbar({ totalProducts, currentPage, totalPages, isLoading }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            aria-hidden="true"
          >
            <svg
              className="h-6 w-6 text-emerald-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <rect x="3" y="4" width="18" height="12" rx="2" />
              <path d="M2 20h20" strokeLinecap="round" />
              <path d="M9 16v4m6-4v4" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
              TechStore{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Explorer
              </span>
            </h1>
            <p className="text-xs text-slate-400 sm:text-sm">
              ტექნიკის მაღაზიის ინტერაქტიული კატალოგი
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
          <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-slate-300">
            <span
              className={`h-2 w-2 rounded-full ${
                isLoading
                  ? 'animate-ping bg-cyan-400'
                  : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
              }`}
              aria-hidden="true"
            />
            <span>ნაპოვნია:</span>
            <strong className="font-semibold text-white">
              {totalProducts}
            </strong>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-slate-300">
            <span>გვერდი: </span>
            <strong className="font-semibold text-cyan-300">
              {totalPages > 0 ? `${currentPage} / ${totalPages}` : '0 / 0'}
            </strong>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
