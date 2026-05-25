import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Início', path: '/' },
  { name: 'Portfólio', path: '/portfolio' },
  { name: 'Artistas', path: '/artistas' },
  { name: 'Piercing', path: '/piercing' },
  { name: 'Cuidados', path: '/cuidados' },
  { name: 'Contato', path: '/contato' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300',
        scrolled ? 'bg-background/95 backdrop-blur-md border-b py-2' : 'bg-transparent py-4'
      )}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <span className="text-primary italic">Fine</span>
          <span className="text-foreground">Art</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                location.pathname === item.path ? 'text-primary' : 'text-foreground/70'
              )}
            >
              {item.name}
            </Link>
          ))}
          <a
            href="https://wa.me/5511941457601"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-opacity"
          >
            AGENDAR AGORA
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          'fixed inset-0 top-[60px] bg-background z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-300 md:hidden',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              'text-2xl font-semibold',
              location.pathname === item.path ? 'text-primary' : 'text-foreground'
            )}
          >
            {item.name}
          </Link>
        ))}
        <div className="flex gap-6 mt-4">
          <Instagram className="text-foreground/70" />
          <Facebook className="text-foreground/70" />
        </div>
        <a
          href="https://wa.me/5511941457601"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary text-primary-foreground px-8 py-3 rounded-full text-lg font-bold"
        >
          AGENDAR VIA WHATSAPP
        </a>
      </div>
    </header>
  );
}
