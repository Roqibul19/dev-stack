const badgeStyles = {
  Frontend: 'text-sky-600 bg-sky-50 border-sky-100',
  Backend: 'text-emerald-600 bg-emerald-50 border-emerald-100',
  Database: 'text-rose-600 bg-rose-50 border-rose-100',
  Language: 'text-amber-600 bg-amber-50 border-amber-100',
  Styling: 'text-cyan-600 bg-cyan-50 border-cyan-100',
  DevOps: 'text-blue-600 bg-blue-50 border-blue-100',
  Tools: 'text-violet-600 bg-violet-50 border-violet-100',
}

const TechCard = ({ tech, isAdded, onAdd }) => {
  const { name, category, description, icon, rating, difficulty, badge } = tech

  return (
    <article className="flex flex-col bg-white border border-slate-100 rounded-2xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:shadow-lg hover:-translate-y-0.5 transition-all">
      <div className="flex items-start justify-between">
        <img src={icon} alt={`${name} logo`} className="w-8 h-8 object-contain" loading="lazy" />
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
            badgeStyles[category] || badgeStyles.Tools
          }`}
        >
          {badge}
        </span>
      </div>

      <h3 className="mt-4 text-xl font-bold">{name}</h3>
      <p className="mt-2 text-sm text-slate-500 leading-relaxed flex-1">{description}</p>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
        <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-700 font-medium">{category}</span>
        <span className="text-slate-500">{difficulty}</span>
        <span className="flex items-center gap-1 font-semibold text-slate-700">
          <svg width="13" height="13" viewBox="0 0 20 20" fill="#f59e0b" aria-hidden="true">
            <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L10 14.9l-5.25 2.75 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
          </svg>
          {rating}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onAdd(tech)}
        aria-disabled={isAdded}
        className={`mt-4 w-full py-2.5 rounded-lg text-sm font-medium transition-colors ${
          isAdded
            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
            : 'bg-ink text-white hover:bg-slate-800'
        }`}
      >
        {isAdded ? '✓ Added to Stack' : 'Add to Stack'}
      </button>
    </article>
  )
}

export default TechCard
