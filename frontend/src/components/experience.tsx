const Experience = () => {
  return (
    <section id="experience" className="section mt-16 sm:mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-3xl p-6 sm:p-8 hover-glow">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl sm:text-3xl font-bold">Experience</h2>
          </div>
          <div className="mt-6 space-y-4">
            {/* Timeline Item */}
            <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 grid place-items-center">
                    <svg width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M4 6h16v2H4zm0 5h16v2H4zm0 5h10v2H4z"/></svg>
                  </div>
                  <div>
                    <div className="font-semibold">Data and Quality Analyst — V4U HR Solutions, India.</div>
                    <div className="text-sm text-white/60 text-start">2025 — Present</div>
                  </div>
                </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;