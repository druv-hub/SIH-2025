import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Globe, Leaf } from "lucide-react";
import i18n from "../i18n";
import { useTranslation } from "react-i18next";

const TopNavigationBar = () => {
  const [isLangDropdownOpen, setLangDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getLinkClassName = (isActive) => {
    const base = "text-muted-foreground hover:text-primary px-3 py-2 transition-all duration-300 font-medium relative group";
    const active = "text-primary font-semibold";
    return isActive ? `${active} ${base}` : base;
  };

  const changeLang = (lng) => {
    i18n.changeLanguage(lng);
    setLangDropdownOpen(false);
  };

  return (
    <nav className={`backdrop-blur-md bg-white/80 border-b border-border p-4 flex justify-between items-center sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-lg' : 'shadow-sm'}`}>
      {/* Logo */}
      <NavLink to="/" className="flex items-center gap-2 group">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <Leaf className="w-6 h-6 text-white" />
        </div>
        <span className="text-2xl font-bold gradient-text">Vriddhi</span>
      </NavLink>

      {/* Menu */}
      <div className="flex items-center space-x-2">
        <NavLink
          to="/"
          className={({ isActive }) => getLinkClassName(isActive)}
        >
          {({ isActive }) => (
            <>
              {t("nav_home")}
              <span className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            </>
          )}
        </NavLink>

        <NavLink
          to="/dashboard"
          className={({ isActive }) => getLinkClassName(isActive)}
        >
          {({ isActive }) => (
            <>
              {t("nav_dashboard")}
              <span className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            </>
          )}
        </NavLink>

        <NavLink
          to="/experts"
          className={({ isActive }) => getLinkClassName(isActive)}
        >
          {({ isActive }) => (
            <>
              {t("nav_experts")}
              <span className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            </>
          )}
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) => getLinkClassName(isActive)}
        >
          {({ isActive }) => (
            <>
              {t("nav_about")}
              <span className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            </>
          )}
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) => getLinkClassName(isActive)}
        >
          {({ isActive }) => (
            <>
              {t("nav_contact")}
              <span className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            </>
          )}
        </NavLink>

        {/* Language Dropdown */}
        <div className="relative ml-4">
          <button
            onClick={() => setLangDropdownOpen(!isLangDropdownOpen)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-muted transition-all duration-300"
          >
            <Globe size={18} />
            <span className="text-sm font-medium">{i18n.language.toUpperCase()}</span>
          </button>

          {isLangDropdownOpen && (
            <div className="absolute right-0 mt-2 w-36 bg-card rounded-lg shadow-xl border border-border py-2 z-20 animate-fade-in-scale">
              <button
                onClick={() => changeLang("en")}
                className="block w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors text-left"
              >
                English
              </button>
              <button
                onClick={() => changeLang("hi")}
                className="block w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors text-left"
              >
                हिंदी
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default TopNavigationBar;
