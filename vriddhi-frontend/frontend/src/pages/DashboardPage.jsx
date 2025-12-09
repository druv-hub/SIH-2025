import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Leaf, Users, TrendingUp, Calendar,
  Cloud, MessageSquare, BookOpen, Phone, Sprout, LogOut
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getDashboardStats, getFarms } from '../api';

const DashboardPage = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [userFarms, setUserFarms] = useState([]);
  const [dashboardStats, setDashboardStats] = useState({
    total_farms: 0,
    total_land_area: 0,
    average_farm_size: 0,
    most_common_crop: null
  });
  const [statsLoading, setStatsLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    // Check if user is logged in
    const userStr = localStorage.getItem('vriddhi_user');
    if (!userStr) {
      navigate('/login');
      return;
    }

    const user = JSON.parse(userStr);
    setCurrentUser(user);

    // Load dashboard stats and user farms from API
    loadDashboardData(user.id);
  }, [navigate]);

  const loadDashboardData = async (userId) => {
    try {
      // Fetch dashboard stats
      const statsResponse = await getDashboardStats();
      if (statsResponse.status === 'success' && statsResponse.data) {
        setDashboardStats(statsResponse.data);
      }

      // Fetch user farms
      const farmsResponse = await getFarms();
      if (farmsResponse.status === 'success' && farmsResponse.data) {
        const userFarmsList = farmsResponse.data.filter(farm => farm.user_id === userId);
        setUserFarms(userFarmsList);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setStatsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('vriddhi_token');
    localStorage.removeItem('vriddhi_user');
    navigate('/login');
  };

  if (!currentUser) {
    return null; // Will redirect to login
  }

  return (
    <div className="min-h-screen bg-off-white py-8 bg-texture-overlay">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">{t('nav.dashboard')}</h1>
            <p className="text-gray-600 mt-2">
              {t('dashboard.welcome')}, {currentUser.full_name || currentUser.username}!
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition btn-primary shadow-soft"
          >
            <LogOut className="w-4 h-4" />
            {t('dashboard.logout')}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="fade-in-item" style={{ animationDelay: '0.1s' }}>
            <DashboardCard
              to="/crop-planner"
              icon={<Sprout className="w-8 h-8" />}
              title={t('dashboard.cards.cropPlanner')}
              description={t('dashboard.cards.cropPlannerDesc')}
              color="bg-soft-green-gradient"
              imageClass="bg-green-100"
            />
          </div>
          <div className="fade-in-item" style={{ animationDelay: '0.2s' }}>
            <DashboardCard
              to="/farm-help"
              icon={<Leaf className="w-8 h-8" />}
              title={t('dashboard.cards.farmHelp')}
              description={t('dashboard.cards.farmHelpDesc')}
              color="bg-soft-blue-gradient"
              imageClass="bg-blue-100"
            />
          </div>
          <div className="fade-in-item" style={{ animationDelay: '0.3s' }}>
            <DashboardCard
              to="/experts"
              icon={<Users className="w-8 h-8" />}
              title={t('dashboard.cards.experts')}
              description={t('dashboard.cards.expertsDesc')}
              color="bg-soft-blue-gradient"
              imageClass="bg-indigo-100"
            />
          </div>
          <div className="fade-in-item" style={{ animationDelay: '0.4s' }}>
            <DashboardCard
              to="/farm-help"
              icon={<TrendingUp className="w-8 h-8" />}
              title={t('dashboard.cards.marketPrices')}
              description={t('dashboard.cards.marketPricesDesc')}
              color="bg-soft-green-gradient"
              imageClass="bg-emerald-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 fade-in-item" style={{ animationDelay: '0.5s' }}>
            <div className="bg-white rounded-xl shadow-soft p-6 card-hover">
              <h2 className="text-2xl font-bold mb-4">{t('dashboard.quickActions.title')}</h2>
              <div className="grid grid-cols-2 gap-4">
                <QuickAction
                  to="/crop-planner"
                  icon={<Sprout className="w-6 h-6" />}
                  title={t('dashboard.quickActions.cropPlanner')}
                />
                <QuickAction
                  to="/experts"
                  icon={<Phone className="w-6 h-6" />}
                  title={t('dashboard.quickActions.callExpert')}
                />
                <QuickAction
                  to="/farm-help"
                  icon={<TrendingUp className="w-6 h-6" />}
                  title={t('dashboard.quickActions.mandiPrices')}
                />
                <QuickAction
                  icon={<MessageSquare className="w-6 h-6" />}
                  title={t('dashboard.quickActions.quickHelp')}
                  onClick={() => {
                    window.botpress?.open?.();
                  }}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="fade-in-item mb-6" style={{ animationDelay: '0.6s' }}>
              <div className="bg-white rounded-xl shadow-soft p-6 card-hover">
                <h2 className="text-2xl font-bold mb-4">{t('dashboard.userProfile.title')}</h2>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">{t('dashboard.userProfile.name')}</p>
                    <p className="font-semibold text-gray-800">{currentUser.full_name || currentUser.username}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">{t('dashboard.userProfile.username')}</p>
                    <p className="font-semibold text-gray-800">{currentUser.username}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">{t('dashboard.userProfile.phone')}</p>
                    <p className="font-semibold text-gray-800">
                      {currentUser.phone || t('dashboard.userProfile.notProvided')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="fade-in-item" style={{ animationDelay: '0.7s' }}>
              <div className="bg-white rounded-xl shadow-soft p-6 card-hover">
                <h2 className="text-2xl font-bold mb-4">{t('dashboard.stats.title')}</h2>
                {statsLoading ? (
                  <div className="flex justify-center py-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <StatItem label={t('dashboard.stats.activeFarms')} value={dashboardStats.total_farms || 0} />
                    <StatItem label={t('dashboard.stats.totalLandArea')} value={`${(dashboardStats.total_land_area || 0).toFixed(1)} acres`} />
                    <StatItem label={t('dashboard.stats.averageFarmSize')} value={`${(dashboardStats.average_farm_size || 0).toFixed(1)} acres`} />
                    {dashboardStats.most_common_crop && (
                      <StatItem label={t('dashboard.stats.mostCommonCrop')} value={dashboardStats.most_common_crop} />
                    )}
                  </div>
                )}
                <Link
                  to="/view-farms"
                  className="mt-4 block w-full bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary/90 transition text-center btn-primary shadow-soft"
                >
                  {t('dashboard.stats.viewFarms')}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-soft-gradient text-gray-800 rounded-xl shadow-soft p-6 fade-in-item" style={{ animationDelay: '0.8s' }}>
          <h2 className="text-2xl font-bold mb-2">{t('dashboard.welcomeBanner.title')}</h2>
          <p className="mb-4">
            {t('dashboard.welcomeBanner.description')}
          </p>
          <Link
            to="/farm-help"
            className="inline-block bg-white text-primary px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition btn-primary shadow-soft"
          >
            {t('dashboard.welcomeBanner.explore')}
          </Link>
        </div>
      </div>
    </div>
  );
};

const DashboardCard = ({ to, icon, title, description, color, imageClass }) => {
  const content = (
    <div className={`${color} text-gray-800 rounded-xl p-6 hover:shadow-soft-xl transition transform hover:-translate-y-1 cursor-pointer h-full card-hover`}>
      <div className={`w-16 h-16 ${imageClass} rounded-lg flex items-center justify-center mb-4`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );

  return to ? (
    <Link to={to}>{content}</Link>
  ) : (
    <div>{content}</div>
  );
};

const QuickAction = ({ to, icon, title, onClick }) => {
  const content = (
    <div className="bg-gray-50 hover:bg-gray-100 rounded-lg p-4 flex flex-col items-center justify-center text-center transition cursor-pointer h-full">
      <div className="bg-primary/10 p-3 rounded-lg mb-2">
        {icon}
      </div>
      <span className="text-sm font-medium text-gray-700">{title}</span>
    </div>
  );

  if (to) {
    return <Link to={to}>{content}</Link>;
  }

  return (
    <div onClick={onClick}>
      {content}
    </div>
  );
};

const StatItem = ({ label, value }) => (
  <div className="flex justify-between items-center">
    <span className="text-gray-600">{label}</span>
    <span className="font-bold text-lg">{value}</span>
  </div>
);

export default DashboardPage;