import { Link } from "react-router-dom";
import logoMark from "@/assets/logo-mark.png";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <img src={logoMark} alt="Логотип Точка Ноль" width={47} height={28} loading="lazy" decoding="async" className="h-7 w-auto" />
            <span className="text-foreground font-bold text-sm tracking-wider uppercase">
              Точка Ноль
            </span>
          </div>

          <nav aria-label="Навигация внизу страницы" className="flex flex-wrap justify-center gap-8">
            <a href="/#what-is" className="text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
              О методе
            </a>
            <a href="/#services" className="text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
              Услуги
            </a>
            <a href="/#contact" className="text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
              Запись
            </a>
          </nav>

          <div className="text-center md:text-right">
            <p className="text-xs text-muted-foreground">
              © 2025–2027 Точка Ноль. Все права защищены.
            </p>
            <Link 
              to="/legal" 
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Политика конфиденциальности
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
