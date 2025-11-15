

const Projects = () => {

  return (
    <section id="projects" className="section mt-16 sm:mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-3xl p-6 sm:p-8 hover-glow">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 className="text-2xl sm:text-3xl font-bold">Projects</h2> 
          </div>

          <div id="projectsGrid" className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Project Card */}
            <article className="project-card group rounded-2xl overflow-hidden bg-white/5 ring-1 ring-white/10" data-tags="web ui">
              <div className="relative h-40 bg-gradient-to-br from-violet-600/50 to-cyan-400/40 grid place-items-center">
                <svg width="52" height="52" viewBox="0 0 24 24" className="text-white/90"><path fill="currentColor" d="M4 5h16v3H4zm0 5h16v9H4z"/></svg>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition"></div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold">College Verse</h3>
                <p className="text-sm text-white/70 mt-1">A platform for college students to connect with best colleges in India.</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs px-2 py-1 rounded-full bg-white/10 ring-1 ring-white/15">Web</span>
                  <span className="text-xs px-2 py-1 rounded-full bg-white/10 ring-1 ring-white/15">UI</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <a href="https://college-verse-seven.vercel.app/" target="_blank" rel="noopener noreferrer"><div className="px-3 py-1.5 rounded-lg bg-white/10 ring-1 ring-white/15 text-sm text-white hover:bg-white/15 hover:text-white transition">Open</div></a>
                </div>
              </div>
            </article>

            <article className="project-card group rounded-2xl overflow-hidden bg-white/5 ring-1 ring-white/10" data-tags="tooling">
              <div className="relative h-40 bg-gradient-to-br from-fuchsia-600/50 to-rose-400/40 grid place-items-center">
                <svg width="52" height="52" viewBox="0 0 24 24" className="text-white/90"><path fill="currentColor" d="M20 6h-8l-2-2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2z"/></svg>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition"></div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold">Agri AI</h3>
                <p className="text-sm text-white/70 mt-1">Automated token pipeline for multi‑brand systems.</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs px-2 py-1 rounded-full bg-white/10 ring-1 ring-white/15">Tooling</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <a href="https://agri-ai-wine.vercel.app/" target="_blank" rel="noopener noreferrer"><div className="px-3 py-1.5 rounded-lg bg-white/10 ring-1 ring-white/15 text-sm text-white hover:bg-white/15 hover:text-white transition">Open</div></a>
                </div>
              </div>
            </article>

            <article className="project-card group rounded-2xl overflow-hidden bg-white/5 ring-1 ring-white/10" data-tags="ui">
              <div className="relative h-40 bg-gradient-to-br from-emerald-600/50 to-teal-400/40 grid place-items-center">
                <svg width="52" height="52" viewBox="0 0 24 24" className="text-white/90"><path fill="currentColor" d="M5 3h14a2 2 0 0 1 2 2v2H3V5a2 2 0 0 1 2-2m16 6v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/></svg>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition"></div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold">Adarsh Academy</h3>
                <p className="text-sm text-white/70 mt-1">Web representation of Educational Institute based in Ranchi,Jharkhand </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs px-2 py-1 rounded-full bg-white/10 ring-1 ring-white/15">UI</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <a href="https://adarsh-academy-gpon.vercel.app/" target="_blank" rel="noopener noreferrer"><div className="px-3 py-1.5 rounded-lg bg-white/10 ring-1 ring-white/15 text-sm text-white hover:bg-white/15 hover:text-white transition">Open</div></a>
                </div>
              </div>
            </article>

            <article className="project-card group rounded-2xl overflow-hidden bg-white/5 ring-1 ring-white/10" data-tags="web">
              <div className="relative h-40 bg-gradient-to-br from-sky-600/50 to-indigo-400/40 grid place-items-center">
                <svg width="52" height="52" viewBox="0 0 24 24" className="text-white/90"><path fill="currentColor" d="M12 7a5 5 0 1 1 0 10A5 5 0 0 1 12 7m0-5a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1m0 18a1 1 0 0 1 1 1v2h-2v-2a1 1 0 0 1 1-1m10-8a1 1 0 0 1-1 1h-2a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1M5 12a1 1 0 0 1-1 1H2v-2h2a1 1 0 0 1 1 1"/></svg>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition"></div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold">Unload.services</h3>
                <p className="text-sm text-white/70 mt-1">Transportation and logistices web app.</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs px-2 py-1 rounded-full bg-white/10 ring-1 ring-white/15">Web</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <a href="https://www.unload.services/" target="_blank" rel="noopener noreferrer"><div className="px-3 py-1.5 rounded-lg bg-white/10 ring-1 ring-white/15 text-sm text-white hover:bg-white/15 hover:text-white transition">Open</div></a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;