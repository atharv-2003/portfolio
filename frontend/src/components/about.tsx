const About = () => {
  return (
    <section id="about" className="section mt-16 sm:mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass rounded-3xl p-6 sm:p-8 hover-glow">
            <h2 className="text-2xl sm:text-3xl font-bold">About Me</h2>
            <p className="mt-4 text-white/70 leading-relaxed">Passionate Quality Engineer and Data Analyst with 1+ years of experience in ensuring product excellence and deriving actionable insights from complex datasets. I specialize in implementing robust testing frameworks, statistical analysis, and quality assurance processes that drive continuous improvement and business growth.</p>
            <div className="mt-10 flex flex-wrap gap-2">
              <span className="text-xs px-3 py-1 rounded-full bg-white/10 ring-1 ring-white/15 text-white/80">Data Insights</span>
              <span className="text-xs px-3 py-1 rounded-full bg-white/10 ring-1 ring-white/15 text-white/80">Accessibility</span>
              <span className="text-xs px-3 py-1 rounded-full bg-white/10 ring-1 ring-white/15 text-white/80">Performance</span>
            </div>
          </div>
          <div className="glass rounded-3xl p-6 sm:p-8 hover-glow">
            <h3 className="text-xl font-bold">Quick Info</h3>
            <ul className="mt-4 space-y-3 text-white/80">
              <li className="flex items-center justify-between"><span>Based in</span><span>Pune,Maharastra</span></li>
              <li className="flex items-center justify-between"><span>Experience</span><span>1+ years</span></li>
              <li className="flex items-center justify-between"><span>Focus</span><span>Q.A and Data Analyst</span></li>
              <li className="flex items-center justify-between"><span>Languages</span><span>English, Hindi, Marathi, Tamil</span></li>
            </ul>
            <a href="#contact"><div className="mt-5 inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 ring-1 ring-white/15 px-4 py-2 rounded-xl">
              Let's work together
              <svg width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" d="m13.172 12l-4.95-4.95l1.414-1.414L16 12l-6.364 6.364l-1.414-1.414z"/></svg></div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;