import React, { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { User } from 'lucide-react';
import ExpertCard from '../components/ExpertCard';
import ExpertProfileModal from '../components/ExpertProfileModal';
import Tab from '../components/Tab';
import { getExperts } from '../api';
import Spinner from '../components/Spinner';

const ExpertDirectoryPage = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('All');
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categoryMapping = {
    'Soil Health': 'Soil Scientist',
    'Crop Planning': 'Crop Expert',
    'Irrigation': 'Irrigation',
    'Dairy Management': 'Livestock',
    'Pest Control': 'Crop Expert',
    'Organic Farming': 'Crop Expert',
    'Farm Machinery': 'Crop Expert',
    'Farm Finance': 'Crop Expert'
  };

  const categories = [
    { key: 'All', label: t("experts.category_all") },
    { key: 'Crop Expert', label: t("experts.category_crop") },
    { key: 'Soil Scientist', label: t("experts.category_soil") },
    { key: 'Livestock', label: t("experts.category_livestock") },
    { key: 'Irrigation', label: t("experts.category_irrigation") }
  ];

  useEffect(() => {
    const fetchExperts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getExperts();
        let expertsData = response?.data || (Array.isArray(response) ? response : []);
        
        if (!Array.isArray(expertsData)) {
          throw new Error("Invalid response format from server.");
        }

        const mappedExperts = expertsData.map(expert => ({
          ...expert,
          rating: expert.rating || 4,
          displayCategory: categoryMapping[expert.category] || expert.category
        }));
        setExperts(mappedExperts);

      } catch (err) {
        let errorMessage = "Failed to load experts.";
        if (err.isNetworkError) {
          errorMessage = "Cannot connect to backend. Please ensure the server is running.";
        } else if (err.status === 404) {
          errorMessage = "API endpoint not found (404). Check backend routes.";
        } else {
          errorMessage = `An error occurred: ${err.message}`;
        }
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };
    fetchExperts();
  }, []);

  const filteredExperts = useMemo(() => {
    if (activeTab === 'All') return experts;
    return experts.filter(expert => expert.displayCategory === activeTab);
  }, [activeTab, experts]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8 sm:mb-12 animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <User className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">{t("experts.title")}</h1>
          </div>
          <p className="text-base sm:text-lg text-muted-foreground">Connect with certified agricultural specialists</p>
        </div>
        
        <div className="mb-8">
          <div className="border-b border-border bg-card rounded-t-lg px-2 sm:px-4 overflow-x-auto">
            <nav className="flex space-x-1 sm:space-x-2 whitespace-nowrap">
              {categories.map(category => (
                <Tab key={category.key} label={category.label} isActive={activeTab === category.key} onClick={() => setActiveTab(category.key)} />
              ))}
            </nav>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-16"><Spinner size="lg" /></div>
        ) : error ? (
          <div className="text-center py-16">
            <div className="p-6 bg-destructive/10 border border-destructive/20 rounded-lg max-w-2xl mx-auto">
              <p className="text-destructive font-semibold mb-4 whitespace-pre-line">{error}</p>
              <button onClick={() => window.location.reload()} className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity">Retry</button>
            </div>
          </div>
        ) : filteredExperts.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-block p-6 bg-muted rounded-full mb-4">
              <User className="w-12 h-12 text-muted-foreground" />
            </div>
            <p className="text-lg text-muted-foreground">No experts found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredExperts.map((expert, index) => (
              <div key={expert.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.05}s` }}>
                <ExpertCard expert={expert} onViewProfile={() => setSelectedExpert(expert)} />
              </div>
            ))}
          </div>
        )}

        <ExpertProfileModal expert={selectedExpert} isOpen={!!selectedExpert} onClose={() => setSelectedExpert(null)} />
      </div>
    </div>
  );
};

export default ExpertDirectoryPage;
