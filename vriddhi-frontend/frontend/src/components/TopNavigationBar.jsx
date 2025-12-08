import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Globe, Leaf, Menu, X } from "lucide-react";
import i18n from "../i18n";
import { useTranslation } from "react-i18next";

const TopNavigationBar = () => {
  const [isLangDropdownOpen, setLangDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    { to: "/", label: t("nav_home") },
    { to: "/dashboard", label: t("nav_dashboard") },
    { to: "/experts", label: t("nav_experts") },
    { to: "/about", label: t("nav_about") },
    { to: "/contact", label: t("nav_contact") },
  ];

  const getLinkClassName = (isActive) => {
    const base = "text-muted-foreground hover:text-primary px-3 py-2 transition-all duration-300 font-medium relative group";
    const active = "text-primary font-semibold";
    return isActive ? `${active} ${base}` : base;
  };

  const changeLang = (lng) => {
    i18n.changeLanguage(lng);
    setLangDropdownOpen(false);
    closeMobileMenu();
  };

  const renderNavLinks = (isMobile = false) =>
    navLinks.map((link) => (
      <NavLink
        key={link.to}
        to={link.to}
        onClick={closeMobileMenu}
        className={({ isActive }) =>
          isMobile
            ? `block text-lg py-3 px-4 text-foreground hover:bg-muted ${isActive ? 'font-bold text-primary' : ''}`
            : getLinkClassName(isActive)
        }
      >
        {({ isActive }) => (
          <>
            {link.label}
            {!isMobile && (
              <span
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
              />
            )}
          </>
        )}
      </NavLink>
    ));

  return (
    <nav className={`backdrop-blur-md bg-white/80 border-b border-border p-4 sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-lg' : 'shadow-sm'}`}>
      <div className="flex justify-between items-center">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 group" onClick={closeMobileMenu}>
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold gradient-text">Vriddhi</span>
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-2">
          {renderNavLinks()}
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
                <button onClick={() => changeLang("en")} className="block w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors text-left">English</button>
                <button onClick={() => changeLang("hi")} className="block w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors text-left">हिंदी</button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-foreground">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-border animate-fade-in-down">
          <div className="flex flex-col space-y-2">
            {renderNavLinks(true)}
            <div className="px-4 pt-4">
              <p className="text-sm font-semibold mb-2 text-muted-foreground">{t('change_language')}</p>
              <div className="flex gap-2">
                <button onClick={() => changeLang("en")} className={`flex-1 py-2 rounded-md text-sm ${i18n.language === 'en' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>English</button>
                <button onClick={() => changeLang("hi")} className={`flex-1 py-2 rounded-md text-sm ${i18n.language === 'hi' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>हिंदी</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default TopNavigationBar;
