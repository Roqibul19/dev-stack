const YourStack = ({ stack, onRemove, onRemoveAll }) => {
  const count = stack.length

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <h3 className="text-lg font-bold">Your Stack</h3>
      <p className="text-sm text-slate-400 mt-0.5">
        {count === 0 ? 'No technologies selected yet.' : `${count} Technology Selected`}
      </p>

      {count === 0 ? (
        <div className="mt-4 border border-dashed border-slate-200 rounded-xl py-8 text-center text-sm text-slate-400">
          Your stack is empty.
        </div>
      ) : (
        <>
          <ul className="mt-4 grid grid-cols-1 gap-2">
            {stack.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-3 border border-slate-200 rounded-xl px-3 py-2.5"
              >
                <img src={item.icon} alt={`${item.name} logo`} className="w-7 h-7 object-contain" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{item.name}</p>
                  <p className="text-[11px] text-slate-400">{item.category}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item)}
                  className="p-1 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                  aria-label={`Remove ${item.name} from stack`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onRemoveAll}
            className="mt-8 w-full border border-rose-200 text-rose-600 font-semibold py-2 rounded-lg hover:bg-rose-50 transition-colors"
          >
            Remove All
          </button>
        </>
      )}
    </div>
  )
}

export default YourStack
