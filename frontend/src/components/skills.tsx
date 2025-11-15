import { useSkillsAnimation } from './function';

const Skills = () => {
  useSkillsAnimation();

  return (
    <section id="skills" className="section mt-16 sm:mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-3xl p-6 sm:p-8 hover-glow">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl sm:text-3xl font-bold">Skills</h2>
            <div className="text-sm text-white/60">Auto-animated on scroll</div>
          </div>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {/* Each bar gets data-level for width */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-white/80">SQL & Databases</span>
                <span className="text-white/60 text-sm">75%</span>
              </div>
              <div className="h-2 mt-2 rounded-full bg-white/10 overflow-hidden">
                <div className="skill-bar h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" data-level="75"></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-white/80">Snow Flake, AWS, Dbeaver</span>
                <span className="text-white/60 text-sm">70%</span>
              </div>
              <div className="h-2 mt-2 rounded-full bg-white/10 overflow-hidden">
                <div className="skill-bar h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" data-level="70"></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-white/80">Java Selenium</span>
                <span className="text-white/60 text-sm">60%</span>
              </div>
              <div className="h-2 mt-2 rounded-full bg-white/10 overflow-hidden">
                <div className="skill-bar h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" data-level="60"></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-white/80">React</span>
                <span className="text-white/60 text-sm">80%</span>
              </div>
              <div className="h-2 mt-2 rounded-full bg-white/10 overflow-hidden">
                <div className="skill-bar h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" data-level="80"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;