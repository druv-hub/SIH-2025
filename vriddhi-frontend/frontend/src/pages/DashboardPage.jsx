import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Plus, TrendingUp, Sprout } from 'lucide-react';
import Card from '../components/Card';
import FarmCard from '../components/FarmCard';
import { getFarms } from '../api';

const DashboardPage = () => {
  const { t } = useTranslation();
  const [farms, setFarms] = useState([]);

  useEffect(() => {
    getFarms().then((res) => {
      setFarms(res.data);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="mb-12 animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">{t("dashboard.welcome")}</h1>
          </div>
          <p className="text-lg text-muted-foreground">Manage your farms and track your agricultural operations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 border-l-4 border-l-primary">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Farms</p>
                <p className="text-3xl font-bold text-foreground">{farms.length}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Sprout className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-accent">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Crops</p>
                <p className="text-3xl font-bold text-foreground">
                  {farms.reduce((acc, farm) => acc + (farm.crops?.length || 0), 0)}
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-secondary">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Acres</p>
                <p className="text-3xl font-bold text-foreground">
                  {farms.reduce((acc, farm) => acc + (farm.size || 0), 0).toFixed(1)}
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </Card>
        </div>

        {/* Farms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link to="/add-farm" className="md:col-span-1">
            <Card className="flex flex-col items-center justify-center h-full min-h-[300px] text-center cursor-pointer group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/5 to-[var(--color-accent)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Plus className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {t("dashboard.add_new_farm")}
                </h2>
                <p className="text-sm text-muted-foreground mt-2">Start managing a new farm</p>
              </div>
            </Card>
          </Link>

          {farms.map((farm, index) => (
            <div key={farm.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <FarmCard farm={farm} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
