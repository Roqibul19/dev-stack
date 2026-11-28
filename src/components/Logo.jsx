const Logo = ({ size = 'md' }) => {
  const box = size === 'sm' ? 'w-7 h-7 text-[11px]' : 'w-8 h-8 text-xs'

  return (
    <a href="#home" className="flex items-center gap-2 shrink-0" aria-label="Dev Stack home">
      <span
        className={`${box} bg-brand-gradient rounded-lg grid place-items-center font-bold text-white`}
      >
        DS
      </span>
      <span className="text-xl font-bold tracking-tight">
        Dev <span className="text-brand-gradient">Stack</span>
      </span>
    </a>
  )
}

export default Logo
