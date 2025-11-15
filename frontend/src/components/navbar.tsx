import { useMobileMenu } from './function';
import logo from '../../public/img.jpg';

const Navbar = () => {
  const { isOpen: isMobileMenuOpen, toggleMenu: toggleMobileMenu } = useMobileMenu();

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass mt-4 rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between">
          <a href="#" className=" flex items-center gap-3 group" aria-label="Home">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 grid place-items-center ring-1 ring-white/20">
              <img src={logo} alt="Logo" className="h-auto w-auto rounded-3xl" />
            </div>
            <span className="font-semibold tracking-tight text-white/90 group-hover:text-white transition">
              My Portfolio
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-2">
            <a href="#about"><div className=" px-3 py-2 rounded-lg text-sm text-white/80 hover:text-white hover:bg-white/10 transition">
              About</div>
            </a>
            <a href="#skills"><div className="px-3 py-2 rounded-lg text-sm text-white/80 hover:text-white hover:bg-white/10 transition">
              Skills</div>
            </a>
            <a href="#experience"><div className="px-3 py-2 rounded-lg text-sm text-white/80 hover:text-white hover:bg-white/10 transition">
              Experience</div>
            </a>
            <a href="#projects"><div className="px-3 py-2 rounded-lg text-sm text-white/80 hover:text-white hover:bg-white/10 transition">
              Projects</div>
            </a>
            <a href="#contact"><div className="px-3 py-2 rounded-lg text-sm text-white/80 hover:text-white hover:bg-white/10 transition">
              Contact</div>
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button 
              id="printBtn" 
              className="hover-glow glass rounded-xl px-3 py-2 text-xs sm:text-sm text-white/80 hover:text-white transition tooltip-nav relative" 
              data-tip="Save/print PDF"
              onClick={() => window.print()}
            >
              Save
            </button>
            <button 
              id="menuBtn" 
              className="md:hidden hover-glow glass rounded-xl p-2 text-white/80 hover:text-white" 
              aria-expanded={isMobileMenuOpen} 
              aria-controls="mobileNav" 
              aria-label="Open menu"
              onClick={toggleMobileMenu}
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/>
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        <div 
          id="mobileNav" 
          className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden glass mt-2 rounded-2xl px-4 py-3`}
        >
          <div className="grid gap-1">
            <a href="#about" className="px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition">
              About
            </a>
            <a href="#skills" className="px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition">
              Skills
            </a>
            <a href="#experience" className="px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition">
              Experience
            </a>
            <a href="#projects" className="px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition">
              Projects
            </a>
            <a href="#contact" className="px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition">
              Contact
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;