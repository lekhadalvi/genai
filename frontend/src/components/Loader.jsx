const Loader = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#F8FAFC]">
      <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-teal-600 animate-spin" />
      <p className="text-slate-500 font-medium tracking-tight">Loading...</p>
    </div>
  )
}

export default Loader
