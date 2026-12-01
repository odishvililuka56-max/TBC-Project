function Loader({ count = 8 }) {
  const skeletonCards = Array.from({ length: count }, (_, index) => index)

  return (
    <div role="status" aria-live="polite" aria-label="იტვირთება მონაცემები">
      <div className="mb-5 flex items-center justify-center gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 px-4 py-3 text-sm text-slate-300">
        <span
          className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-400 border-t-transparent"
          aria-hidden="true"
        />
        <span>იტვირთება ტექნიკის კატალოგი...</span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {skeletonCards.map((item) => (
          <div
            key={item}
            className="animate-pulse overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/70"
          >
            <div className="aspect-[4/3] w-full bg-slate-800/80" />
            <div className="space-y-3 p-4">
              <div className="h-5 w-3/4 rounded-md bg-slate-800" />
              <div className="space-y-2 pt-1">
                <div className="h-3.5 w-full rounded bg-slate-800/80" />
                <div className="h-3.5 w-5/6 rounded bg-slate-800/80" />
                <div className="h-3.5 w-2/3 rounded bg-slate-800/70" />
                <div className="h-3.5 w-4/5 rounded bg-slate-800/70" />
              </div>
              <div className="border-t border-slate-800 pt-3">
                <div className="h-3.5 w-28 rounded bg-slate-800" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Loader
