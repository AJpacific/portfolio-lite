import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isHomepage =
    pathname === '/' || pathname === '/homepage-interactive-developer-portfolio';
  const isOneGramRoute = pathname.startsWith('/onegram');

  const navigationItems = [
    { name: 'Home', href: '#hero' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Security', href: '#security' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Achievements', href: '#achievements' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const getNavHref = (href) => (isHomepage ? href : `/${href}`);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    closeMenu();
    if (isHomepage) {
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    navigate(`/${href}`);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-apple ${isScrolled
          ? 'backdrop-apple bg-white/80 border-b border-apple-gray-100'
          : 'bg-white/0'
          }`}
      >
        <div className="max-w-apple-xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-12">
            {/* Logo */}
            <Link
              to="/"
              className="text-apple-gray-800 font-display font-bold text-xl tracking-tight hover:text-apple-gray-600 transition-colors duration-300"
              onClick={closeMenu}
            >
              AJ
            </Link>

            {/* Desktop Nav */}
            <nav aria-label="Primary" className="hidden lg:flex items-center space-x-5 xl:space-x-8">
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={getNavHref(item.href)}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="text-body-sm text-apple-gray-600 hover:text-apple-gray-800 transition-colors duration-300 font-medium whitespace-nowrap"
                >
                  {item.name}
                </a>
              ))}
              <Link
                to="/onegram"
                aria-current={pathname === '/onegram' ? 'page' : undefined}
                className={`text-body-sm font-semibold text-apple-blue-dark border rounded-full px-3.5 py-1 transition-all duration-300 whitespace-nowrap ${
                  isOneGramRoute
                    ? 'bg-apple-blue/15 border-apple-blue/35'
                    : 'bg-apple-blue/10 border-apple-blue/20 hover:bg-apple-blue/15 hover:border-apple-blue/30'
                }`}
              >
                OneGram
              </Link>
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center">
              <a
                href="mailto:aj4ashutoshjha@gmail.com"
                className="btn-apple btn-apple-primary text-sm px-5 py-2"
              >
                Get in Touch
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 -mr-2 text-apple-gray-600 hover:text-apple-gray-800 transition-colors duration-300"
              aria-label="Toggle menu"
            >
              <Icon
                name={isMenuOpen ? 'X' : 'Menu'}
                size={22}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 ease-apple-spring lg:hidden ${isMenuOpen
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
          }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-white/95 backdrop-apple"
          onClick={closeMenu}
        />

        {/* Menu Content */}
        <div className="relative flex flex-col items-center justify-center h-full space-y-6 sm:space-y-8 overflow-y-auto py-20">
          {navigationItems.map((item, index) => (
            <a
              key={item.href}
              href={getNavHref(item.href)}
              onClick={(e) => scrollToSection(e, item.href)}
              className={`text-3xl font-semibold text-apple-gray-800 hover:text-apple-blue transition-all duration-300 ${isMenuOpen
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
                }`}
              style={{
                transitionDelay: isMenuOpen ? `${index * 60}ms` : '0ms',
              }}
            >
              {item.name}
            </a>
          ))}
          <Link
            to="/onegram"
            onClick={closeMenu}
            aria-current={pathname === '/onegram' ? 'page' : undefined}
            className={`text-2xl font-semibold text-apple-blue-dark border rounded-full px-6 py-2 transition-all duration-300 ${
              isOneGramRoute
                ? 'bg-apple-blue/15 border-apple-blue/35'
                : 'bg-apple-blue/10 border-apple-blue/20 hover:bg-apple-blue/15 hover:border-apple-blue/30'
            } ${isMenuOpen
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4'
              }`}
            style={{
              transitionDelay: isMenuOpen ? `${navigationItems.length * 60}ms` : '0ms',
            }}
          >
            OneGram
          </Link>
          <a
            href="mailto:aj4ashutoshjha@gmail.com"
            onClick={closeMenu}
            className={`btn-apple btn-apple-primary mt-4 transition-all duration-300 ${isMenuOpen
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4'
              }`}
            style={{
              transitionDelay: isMenuOpen ? `${(navigationItems.length + 1) * 60}ms` : '0ms',
            }}
          >
            Get in Touch
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;