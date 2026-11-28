const Loader = () => {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20 gap-3" role="status">
      <span className="loading loading-spinner loading-lg text-brand"></span>
      <p className="text-slate-500 text-sm">Loading technologies...</p>
    </div>
  )
}

export default Loader
