import bannerImg from '../assets/banner-stack.png'

const Banner = () => {
  return (
    <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
      <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-8">
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Build Your Ideal
            <br />
            <span className="text-brand-gradient">Development Stack</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
            Explore frontend, backend, database, and tooling options, compare them side by side, and put
            together the stack that fits your next project.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <a
              href="#technologies"
              className="bg-brand-gradient text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
            >
              Explore Technologies
            </a>
            <a
              href="#about"
              className="border border-slate-200 text-slate-700 font-medium px-10 py-3 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="flex-1 flex justify-center lg:justify-end">
          <img
            src={bannerImg}
            alt="Layered illustration of a development stack"
            className="w-64 sm:w-80 lg:w-[420px] drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}

export default Banner
