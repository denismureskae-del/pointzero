import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logoMark from "@/assets/logo-mark.png";

const navLinks = [
  { href: "what-is", label: "Метод" },
  { href: "about", label: "Автор" },
  { href: "services", label: "Как это работает" },
  { href: "contact", label: "Связаться" },
];

const GlassNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sectionHref = (id: string) => `${location.pathname === "/" ? "" : "/"}#${id}`;

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    if (isMenuOpen) document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-background/90 backdrop-blur-lg border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <a href={location.pathname === "/" ? "#main-content" : "/"} aria-label="Точка Ноль — на главную" className="flex items-center gap-2.5">
            <img src={logoMark} alt="" width={54} height={32} fetchPriority="high" className="h-8 w-auto" />
            <span className="text-foreground font-bold text-sm tracking-wider uppercase">
              Точка Ноль
            </span>
          </a>

          {/* Desktop */}
          <nav aria-label="Основная навигация" className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={sectionHref(link.href)}
                className="text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile */}
          <button id="menu-toggle" aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-3">
            {isMenuOpen ? <X className="w-5 h-5 text-foreground" /> : <Menu className="w-5 h-5 text-foreground" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <nav id="mobile-navigation" aria-label="Мобильная навигация" hidden={!isMenuOpen} className="md:hidden pb-6 bg-background">
          <div className="space-y-4 pt-4 border-t border-border">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={sectionHref(link.href)}
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-full text-left"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
        <noscript><nav aria-label="Навигация без JavaScript" className="md:hidden flex flex-wrap gap-x-5 gap-y-1 pb-3 bg-background">
          {navLinks.map(link => <a key={link.href} href={sectionHref(link.href)} className="text-xs py-2 text-muted-foreground">{link.label}</a>)}
        </nav></noscript>
      </div>
    </header>
  );
};

export default GlassNavbar;
