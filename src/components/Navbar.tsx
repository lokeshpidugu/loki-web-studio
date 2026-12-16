import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';
import Availability from './Availability';
import Logo from './Logo';

const sectionIds = navLinks.map((link) => link.id);

export default function Navbar() {
  const { pathname, key } = useLocation();
  const active = useActiveSection(sectionIds, pathname === '/');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // While the menu is open: lock the page, keep focus inside, close on Escape.
  useEffect(() => {
    if (!open) return;
    const main = document.getElementById('main');
    const footer = document.querySelector('footer');
    document.body.style.overflow = 'hidden';
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');
    headerRef.current?.querySelector<HTMLElement>('#mobile-menu a')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      document.body.style.overflow = '';
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-ink/85 backdrop-blur-xl' : 'border-transparent'
      }`}
    >
      <nav aria-label="Main" className="wrap flex h-18 items-center justify-between gap-4">
        <Link to={{ pathname: '/', hash: '#home' }} aria-label="Loki Web Studio, home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={{ pathname: '/', hash: `#${link.id}` }}
                aria-current={active === link.id ? 'location' : undefined}
                className="rounded-full px-3 py-2 text-sm text-mist transition-colors hover:text-snow aria-[current]:bg-white/8 aria-[current]:text-snow"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <div className="hidden xl:block"><Availability /></div>
          <Link to={{ pathname: '/', hash: '#contact' }} className="btn btn-solid hidden sm:inline-flex">
            Let’s Talk <ArrowUpRight size={16} aria-hidden />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ink lg:hidden"
          >
            <ul className="wrap py-4">
              {navLinks.map((link) => (
                <li key={link.id} className="border-b border-line">
                  <Link
                    to={{ pathname: '/', hash: `#${link.id}` }}
                    onClick={() => setOpen(false)}
                    aria-current={active === link.id ? 'location' : undefined}
                    className="block py-4 font-display text-3xl aria-[current]:text-violet"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="wrap flex flex-col items-start gap-5 pb-10">
              <Availability />
              <Link to={{ pathname: '/', hash: '#contact' }} onClick={() => setOpen(false)} className="btn btn-solid w-full">
                Let’s Talk <ArrowUpRight size={16} aria-hidden />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
