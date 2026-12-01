function ErrorMessage({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="mx-auto my-8 max-w-lg rounded-2xl border border-rose-500/30 bg-rose-950/20 p-8 text-center shadow-lg"
    >
      <div
        className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-rose-500/30 bg-rose-500/15 text-rose-400"
        aria-hidden="true"
      >
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4m0 4h.01" strokeLinecap="round" />
        </svg>
      </div>

      <h2 className="text-lg font-bold text-white">
        დაფიქსირდა შეცდომა
      </h2>
      <p className="mt-2 text-sm text-rose-200/90">
        {message || 'მონაცემების ჩატვირთვა ვერ მოხერხდა. შეამოწმეთ ინტერნეტკავშირი.'}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-400 focus:ring-2 focus:ring-rose-300 focus:ring-offset-2 focus:ring-offset-slate-950 focus:outline-none"
      >
        <span>თავიდან ცდა</span>
      </button>
    </div>
  )
}

export default ErrorMessage

