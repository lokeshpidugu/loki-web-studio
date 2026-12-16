import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { services } from '../data/services';
import { navLinks, site } from '../data/site';
import Logo from './Logo';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const toTop = () => {
    window.scrollTo({ top: 0 }); // smoothness follows the CSS scroll-behavior setting
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <footer className="border-t border-line bg-slate pt-16 pb-8">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-6">
            <Logo />
            <p className="mt-4 max-w-sm leading-relaxed text-mist">
              A digital studio helping businesses build their online presence through websites, creative content and intelligent automation.
            </p>
            <div className="mt-6"><SocialLinks /></div>
          </div>
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="font-semibold">Navigate</h2>
            <ul className="mt-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link to={{ pathname: '/', hash: `#${link.id}` }} className="inline-block py-1.5 text-mist hover:text-snow">{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-4">
            <h2 className="font-semibold">Services</h2>
            <ul className="mt-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link to={{ pathname: '/', hash: '#services' }} className="inline-block py-1.5 text-mist hover:text-snow">{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-mist">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <button type="button" onClick={toTop} className="btn btn-ghost self-start">
            Back to top <ArrowUp size={16} aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
}
