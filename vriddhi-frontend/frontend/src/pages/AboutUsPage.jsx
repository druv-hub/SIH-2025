import React from "react";
import { useTranslation } from "react-i18next";
import { Leaf, Sprout, BarChart3, Users, Shield } from "lucide-react";
import farmerHero from "../assets/farmer-on-phone.png";
import hero_img from "../assets/1.avif";
import about_img2 from "../assets/farm.jpg";
import Card from "../components/Card";

const AboutUsPage = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-background text-foreground">

      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden">
        <img
          src={hero_img}
          alt="Farm Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/20 via-[var(--color-background)]/60 to-[var(--color-accent)]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] via-transparent to-transparent" />
        
        {/* Animated background elements */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[var(--color-primary)]/10 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[var(--color-accent)]/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
        
        <div className="relative z-10 text-center px-6 max-w-4xl animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-extrabold text-foreground mb-6 drop-shadow-lg">
            {t("about.hero_title")}
          </h1>
          <p className="text-xl md:text-2xl text-foreground/90 mt-4 leading-relaxed">
            {t("about.hero_subtitle")}
          </p>
        </div>
      </section>

      {/* ================= MISSION SECTION ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <div className="inline-block mb-6">
              <div className="px-4 py-2 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 text-sm font-medium text-primary">
                Our Mission
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{t("about.mission_title")}</h2>
            <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
              {t("about.mission_para1")}
            </p>
            <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
              {t("about.mission_para2")}
            </p>
          </div>
          <div className="relative animate-fade-in-scale" style={{ animationDelay: "0.2s" }}>
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-border">
              <img src={about_img2} alt="Mission" className="w-full h-auto object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[var(--color-primary)]/5 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </section>

      {/* ================= FEATURE GRID ================= */}
      <section className="py-20 bg-muted/30 relative overflow-hidden">
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-[var(--color-primary)]/5 rounded-full blur-3xl -z-10" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{t("about.offers_title")}</h2>
            <p className="text-lg text-muted-foreground">
              {t("about.offers_subtitle")}
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Feature 1 */}
            <div className="group relative p-8 bg-card rounded-xl border border-border hover:border-[var(--color-primary)]/30 transition-all duration-300 hover:shadow-xl animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[var(--color-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] p-3 mb-4 relative z-10">
                <Leaf size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 relative z-10">{t("about.feature_ai_title")}</h3>
              <p className="text-muted-foreground relative z-10">
                {t("about.feature_ai_desc")}
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group relative p-8 bg-card rounded-xl border border-border hover:border-[var(--color-primary)]/30 transition-all duration-300 hover:shadow-xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[var(--color-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-secondary)] p-3 mb-4 relative z-10">
                <BarChart3 size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 relative z-10">{t("about.feature_cost_title")}</h3>
              <p className="text-muted-foreground relative z-10">
                {t("about.feature_cost_desc")}
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group relative p-8 bg-card rounded-xl border border-border hover:border-[var(--color-primary)]/30 transition-all duration-300 hover:shadow-xl animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[var(--color-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-[var(--color-secondary)] to-[var(--color-primary)] p-3 mb-4 relative z-10">
                <Users size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 relative z-10">{t("about.feature_expert_title")}</h3>
              <p className="text-muted-foreground relative z-10">
                {t("about.feature_expert_desc")}
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group relative p-8 bg-card rounded-xl border border-border hover:border-[var(--color-primary)]/30 transition-all duration-300 hover:shadow-xl animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[var(--color-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] p-3 mb-4 relative z-10">
                <Shield size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 relative z-10">{t("about.feature_gov_title")}</h3>
              <p className="text-muted-foreground relative z-10">
                {t("about.feature_gov_desc")}
              </p>
            </div>

            {/* Feature 5 */}
            <div className="group relative p-8 bg-card rounded-xl border border-border hover:border-[var(--color-primary)]/30 transition-all duration-300 hover:shadow-xl animate-fade-in-up md:col-span-2 lg:col-span-1" style={{ animationDelay: "0.5s" }}>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[var(--color-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-secondary)] p-3 mb-4 relative z-10">
                <Sprout size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 relative z-10">{t("about.feature_dashboard_title")}</h3>
              <p className="text-muted-foreground relative z-10">
                {t("about.feature_dashboard_desc")}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= FUTURE SECTION ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t("about.future_title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t("about.future_para")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <h3 className="text-xl font-bold mb-3 text-foreground">{t("about.future_satellite_title")}</h3>
            <p className="text-muted-foreground">{t("about.future_satellite_desc")}</p>
          </Card>

          <Card className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <h3 className="text-xl font-bold mb-3 text-foreground">{t("about.future_yield_title")}</h3>
            <p className="text-muted-foreground">{t("about.future_yield_desc")}</p>
          </Card>

          <Card className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <h3 className="text-xl font-bold mb-3 text-foreground">{t("about.future_mobile_title")}</h3>
            <p className="text-muted-foreground">{t("about.future_mobile_desc")}</p>
          </Card>
        </div>
      </section>

    </div>
  );
};

export default AboutUsPage;
