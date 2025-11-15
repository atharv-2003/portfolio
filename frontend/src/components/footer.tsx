import { useYear } from './function';

const Footer = () => {
  const year = useYear();

  return (
    <footer className="mt-8 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-2xl px-5 py-4 flex items-center justify-between">
          <p className="text-white/60 text-sm">© {year} Atharav Porl</p>
          <div className="flex items-center gap-3">
            <a href="#home" ><div className="px-3 py-1.5 rounded-lg bg-white/10 ring-1 ring-white/15 text-sm text-white/80 hover:bg-white/15">Back to top</div></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;