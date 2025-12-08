import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Plus, TrendingUp, Sprout, Star } from 'lucide-react';
import Card from '../components/Card';
import FarmCard from '../components/FarmCard';
import { getFarms, getDashboardStats } from '../api';

const DashboardPage = () => {
  const { t } = useTranslation();
  const [farms, setFarms] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [farmsRes, statsRes] = await Promise.all([getFarms(), getDashboardStats()]);
        setFarms(farmsRes.data || []);
        setStats(statsRes.data || {});
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const statCards = [
    { title: "Total Farms", value: stats?.total_farms, icon: Sprout, color: "primary" },
    { title: "Total Land", value: `${stats?.total_land_area || 0} acres`, icon: TrendingUp, color: "accent" },
    { title: "Common Crop", value: stats?.most_common_crop || 'N/A', icon: Star, color: "secondary" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header Section */}
        <div className="mb-8 sm:mb-12 animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center">
              <Sprout className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">{t("dashboard.welcome")}</h1>
          </div>
          <p className="text-base sm:text-lg text-muted-foreground">Manage your farms and track your agricultural operations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="p-6 animate-pulse"><div className="h-20 bg-muted rounded-md"></div></Card>
            ))
          ) : (
            statCards.map((stat, i) => (
              <Card key={i} className={`p-6 border-l-4 border-l-${stat.color}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-2xl sm:text-3xl font-bold text-foreground truncate">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg bg-${stat.color}/10 flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Farms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <Link to="/add-farm" className="sm:col-span-1">
            <Card className="flex flex-col items-center justify-center h-full min-h-[250px] sm:min-h-[300px] text-center cursor-pointer group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 p-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Plus className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {t("dashboard.add_new_farm")}
                </h2>
                <p className="text-sm text-muted-foreground mt-2">Start managing a new farm</p>
              </div>
            </Card>
          </Link>

          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <Card key={i} className="h-[300px] animate-pulse"><div className="h-full bg-muted rounded-md"></div></Card>
            ))
          ) : (
            farms.map((farm, index) => (
              <div key={farm.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.05}s` }}>
                <FarmCard farm={farm} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
