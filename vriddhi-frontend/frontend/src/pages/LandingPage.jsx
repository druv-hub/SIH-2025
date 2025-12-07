import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import farmerImage from '../assets/farmer-on-phone.png';
import { Leaf, Calculator, Users, ArrowRight, Sparkles } from 'lucide-react';
import digitalIndiaLogo from '../assets/digital-india-logo.png';
import makeInIndiaLogo from '../assets/make-in-india.png';
import pmKisanLogo from '../assets/pm-kisan-logo.jpg';
import ministryOfAgricultureLogo from '../assets/ministry-of-agriculture-logo.png';
import GovtSchemes from '../components/GovtSchemes';


const LandingPage = () => {
  const { t } = useTranslation();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/5 via-[var(--color-background)] to-[var(--color-accent)]/5 -z-10" />
        
        {/* Animated Circles */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Left Side: Text Content */}
            <div className="w-full md:w-1/2 flex flex-col justify-center items-start animate-fade-in-up">
              <div className="inline-block mb-6 animate-fade-in-scale">
                <div className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Transforming Agriculture with AI</span>
                </div>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                {t("landing.title")}
                <br />
                <span className="gradient-text">Real Results</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                {t("landing.subtitle")}
              </p>
              
              <Link to="/dashboard" className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                <button className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105 flex items-center gap-2 group">
                  {t("landing.launch_dashboard")}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>

            {/* Right Side: Image */}
            <div className="w-full md:w-1/2 relative animate-fade-in-scale" style={{ animationDelay: "0.4s" }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
                <div 
                  className="h-[500px] md:h-[600px] bg-cover bg-center"
                  style={{ 
                    backgroundImage: `url(${farmerImage})`,
                    transform: `translateY(${scrollY * 0.1}px)`
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-40 h-40 bg-primary/5 rounded-full blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30 relative overflow-hidden">
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Powerful Features</h2>
            <p className="text-lg text-muted-foreground">Everything you need to transform your farming operation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: AI Crop Prediction */}
            <div className="group relative p-8 bg-card rounded-xl border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[var(--color-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] p-3 mb-4 relative z-10">
                <Leaf size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 relative z-10">{t("landing.ai_crop_prediction")}</h3>
              <p className="text-muted-foreground relative z-10">
                {t("landing.ai_crop_description")}
              </p>
            </div>

            {/* Card 2: Smart Cost Calculator */}
            <div className="group relative p-8 bg-card rounded-xl border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[var(--color-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-secondary)] p-3 mb-4 relative z-10">
                <Calculator size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 relative z-10">{t("landing.smart_cost_calculator")}</h3>
              <p className="text-muted-foreground relative z-10">
                {t("landing.smart_cost_description")}
              </p>
            </div>

            {/* Card 3: Expert Connect */}
            <div className="group relative p-8 bg-card rounded-xl border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[var(--color-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-secondary to-primary p-3 mb-4 relative z-10">
                <Users size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 relative z-10">{t("landing.expert_connect")}</h3>
              <p className="text-muted-foreground relative z-10">
                {t("landing.expert_connect_description")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Government Schemes Section */}
      <GovtSchemes />

      {/* Logo Strip Section */}
      <section className="py-16 bg-card border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">{t("landing.aligned_initiatives")}</h2>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            <div className="group hover:scale-110 transition-transform duration-300">
              <img src={digitalIndiaLogo} alt="Digital India" className="h-16 filter grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all" />
            </div>
            <div className="group hover:scale-110 transition-transform duration-300">
              <img src={makeInIndiaLogo} alt="Make in India" className="h-16 filter grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all" />
            </div>
            <div className="group hover:scale-110 transition-transform duration-300">
              <img src={pmKisanLogo} alt="PM-KISAN" className="h-16 filter grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all rounded" />
            </div>
            <div className="group hover:scale-110 transition-transform duration-300">
              <img src={ministryOfAgricultureLogo} alt="Ministry of Agriculture" className="h-16 filter grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LandingPage;
