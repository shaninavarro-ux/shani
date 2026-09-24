import { useEffect, useState } from 'react';
import { Menu, ShoppingBag } from 'lucide-react';
import { themeTextColor, type Chocolate, type ChocolateType } from '../types';

interface NavbarProps {
  theme: ChocolateType;
  sections: Chocolate[];
}

export default function Navbar({ theme, sections }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 bg-transparent transition-[padding,color] duration-500 ${
        scrolled ? 'py-5' : 'py-8'
      }`}
      style={{ color: themeTextColor(theme) }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#white" className="font-serif font-bold text-xl md:text-2xl tracking-[0.2em]">
          CHÂTEAU
        </a>

        <ul className="hidden md:flex items-center gap-10 text-xs font-medium uppercase tracking-[0.3em]">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={`transition-opacity duration-300 hover:opacity-100 ${
                  section.type === theme ? 'opacity-100' : 'opacity-60'
                }`}
              >
                {section.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <button type="button" aria-label="Shopping bag" className="transition-opacity hover:opacity-70">
            <ShoppingBag size={20} strokeWidth={1.5} />
          </button>
          <button type="button" aria-label="Menu" className="md:hidden transition-opacity hover:opacity-70">
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </nav>
  );
}
