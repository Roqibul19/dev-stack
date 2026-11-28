import TechCard from './TechCard'
import Loader from './Loader'

const Technologies = ({ technologies, loading, error, stack, onAdd, children }) => {
  return (
    <section id="technologies" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
        Explore the <span className="text-brand-gradient">Technologies</span>
      </h2>
      <p className="mt-2 text-slate-500 sm:text-lg">Pick one technology per category to build your ideal stack.</p>

      <div className="mt-10 flex flex-col lg:flex-row gap-6 items-start">
        <div className="w-full lg:flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {loading ? (
            <Loader />
          ) : error ? (
            <p className="col-span-full text-center text-rose-600 py-20">{error}</p>
          ) : (
            technologies.map((tech) => (
              <TechCard
                key={tech.id}
                tech={tech}
                isAdded={stack.some((item) => item.id === tech.id)}
                onAdd={onAdd}
              />
            ))
          )}
        </div>

        {/* Sidebar slot */}
        <aside className="w-full lg:w-72 xl:w-80 lg:sticky lg:top-24 order-first lg:order-none">{children}</aside>
      </div>
    </section>
  )
}

export default Technologies
