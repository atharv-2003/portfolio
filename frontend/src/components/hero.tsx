import { useCopyEmail } from './function';

const Hero = () => {
  const { copyEmail } = useCopyEmail();

  return (
    <section className="section pt-24 sm:pt-28" id="home">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
          <div className="glass-strong rounded-3xl p-6 sm:p-8 hover-glow">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm px-3 py-1.5 rounded-full bg-white/10 ring-1 ring-white/15 text-white/80 mb-4">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400"></span>
              Available for freelance and full-time
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Hi, I'm <span className="grad-text">Atharv</span><br />
              I craft modern web experiences
            </h1>
            <p className="mt-4 text-white/70 max-w-xl">A detail-oriented QA and Data Analyst engineer passionate about ensuring quality, accuracy, and insights. I design efficient test strategies, analyze complex datasets, and deliver reliable, data-driven solutions that enhance product performance and decision-making.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#projects"><div className=" inline-flex items-center text-white gap-2 bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 px-5 py-3 rounded-xl font-semibold shadow-lg shadow-violet-900/30 focus-none focus:ring-2 focus:ring-cyan-400">
                View Projects
                <svg width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M13 5h6v6h-2V8.41l-7.29 7.3l-1.42-1.42l7.3-7.29H13zM5 7h5V5H5q-.825 0-1.412.588T3 7v12q0 .825.588 1.413T5 21h12q.825 0 1.413-.587T19 19v-5h-2v5H5V7z"/></svg></div>
              </a>
              <a href="#contact"><div className="hover-glow glass rounded-xl px-5 py-3 font-semibold text-white/90 hover:text-white focus-none focus:ring-2 focus:ring-violet-400">
                Contact Me</div>
              </a>
              <button 
                id="copyEmailBtn" 
                className="hover-glow glass rounded-xl px-5 py-3 font-semibold text-white/90 hover:text-white focus-none focus:ring-2 focus:ring-emerald-400 tooltip relative" 
                data-tip="Copy email"
                onClick={copyEmail}
              >
                Copy Email
              </button>
            </div>
            <div className="mt-6 flex items-center gap-4 text-white/60">
              <div className="flex -space-x-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 ring-2 ring-black/30 grid place-items-center text-[10px]">UI</div>
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-400 ring-2 ring-black/30 grid place-items-center text-[10px]">UX</div>
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-400 ring-2 ring-black/30 grid place-items-center text-[10px]">JS</div>
              </div>
              <span className="text-sm">Design • Frontend • Systems</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-tr from-violet-600/15 via-cyan-400/10 to-transparent rounded-[32px] blur-2xl"></div>
            <div className="glass rounded-3xl p-6 sm:p-8 relative hover-glow">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl p-4 bg-white/5 ring-1 ring-white/10">
                  <div className="text-sm text-white/70">Years Experience</div>
                  <div className="text-3xl font-extrabold mt-1">1+</div>
                </div>
                <div className="rounded-2xl p-4 bg-white/5 ring-1 ring-white/10">
                  <div className="text-sm text-white/70">Projects</div>
                  <div className="text-3xl font-extrabold mt-1">6</div>
                </div>
                <div className="rounded-2xl p-4 bg-white/5 ring-1 ring-white/10">
                  <div className="text-sm text-white/70">Happy Clients</div>
                  <div className="text-3xl font-extrabold mt-1">1</div>
                </div>
                <div className="rounded-2xl p-4 bg-white/5 ring-1 ring-white/10">
                  <div className="text-sm text-white/70">Awards</div>
                  <div className="text-3xl font-extrabold mt-1">2</div>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-xl p-3 bg-white/5 ring-1 ring-white/10 flex items-center justify-center">
                  <span className="text-xs text-white/70">Snow Flake</span>
                </div>
                <div className="rounded-xl p-3 bg-white/5 ring-1 ring-white/10 flex items-center justify-center">
                  <span className="text-xs text-white/70">SQL</span>
                </div>
                <div className="rounded-xl p-3 bg-white/5 ring-1 ring-white/10 flex items-center justify-center">
                  <span className="text-xs text-white/70">Power BI</span>
                </div>
                <div className="rounded-xl p-3 bg-white/5 ring-1 ring-white/10 flex items-center justify-center">
                  <span className="text-xs text-white/70">Java Selenium</span>
                </div>
                <div className="rounded-xl p-3 bg-white/5 ring-1 ring-white/10 flex items-center justify-center">
                  <span className="text-xs text-white/70">MongoDB</span>
                </div>
                <div className="rounded-xl p-3 bg-white/5 ring-1 ring-white/10 flex items-center justify-center">
                  <span className="text-xs text-white/70">React</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick CTA Row */}
        <div className="mt-6 lg:mt-10 grid sm:grid-cols-3 gap-4">
          <div className="glass rounded-2xl p-4 hover-glow">
            <div className="text-white/70 text-sm">Current Focus</div>
            <div className="font-semibold mt-1">Quality Engineering, Data Analysing </div>
          </div>
          <div className="glass rounded-2xl p-4 hover-glow">
            <div className="text-white/70 text-sm">Open To</div>
            <div className="font-semibold mt-1">Remote • Hybrid • Onsite</div>
          </div>
          <div className="glass rounded-2xl p-4 hover-glow">
            <div className="text-white/70 text-sm">Location</div>
            <div className="font-semibold mt-1">Pune, India</div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;