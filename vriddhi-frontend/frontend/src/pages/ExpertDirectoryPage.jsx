import React, { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { User } from 'lucide-react';
import ExpertCard from '../components/ExpertCard';
import ExpertProfileModal from '../components/ExpertProfileModal';
import Tab from '../components/Tab';
import { getExperts } from '../api';

const ExpertDirectoryPage = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('All');
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Map backend categories to frontend display categories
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
        console.log("Fetching experts from API...");
        const response = await getExperts();
        console.log("Experts API response:", response);
        
        // Handle different response formats
        let expertsData = [];
        if (response && response.data) {
          expertsData = Array.isArray(response.data) ? response.data : [];
        } else if (Array.isArray(response)) {
          expertsData = response;
        } else {
          console.error("Unexpected response format:", response);
          setError("Invalid response format from server.");
          return;
        }
        
        if (expertsData.length === 0) {
          console.warn("No experts returned from API");
          setError("No experts available at the moment.");
          return;
        }
        
        // Map backend categories to frontend categories and add default rating
        const mappedExperts = expertsData.map(expert => ({
          ...expert,
          rating: expert.rating || 4, // Default rating if not provided
          displayCategory: categoryMapping[expert.category] || expert.category
        }));
        
        console.log("Mapped experts:", mappedExperts);
        setExperts(mappedExperts);
      } catch (err) {
        console.error("Failed to fetch experts:", err);
        console.error("Error details:", {
          message: err.message,
          stack: err.stack,
          name: err.name
        });
        
        // More detailed error message
        let errorMessage = "Failed to load experts.";
        if (err.isNetworkError || err.message.includes("Failed to fetch") || err.message.includes("NetworkError") || err.message.includes("Cannot connect")) {
          errorMessage = "Cannot connect to backend server. Please:\n1. Make sure the backend is running (python app.py in vriddhi-backend folder)\n2. Check that it's running on http://localhost:5000\n3. Verify CORS is enabled";
        } else if (err.message.includes("404")) {
          errorMessage = "Experts endpoint not found (404). Please check the backend API routes.";
        } else if (err.message.includes("500")) {
          errorMessage = "Server error (500). Check backend logs for details.";
        } else if (err.status === 404) {
          errorMessage = "API endpoint not found. Check backend routes.";
        } else {
          errorMessage = `Failed to load experts: ${err.message}`;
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
    return experts.filter(expert => expert.displayCategory === activeTab || expert.category === activeTab);
  }, [activeTab, experts]);

  const handleViewProfile = (expert) => {
    setSelectedExpert(expert);
  };

  const handleCloseModal = () => {
    setSelectedExpert(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{t("experts.title")}</h1>
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-muted-foreground mt-4">Loading experts...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{t("experts.title")}</h1>
          <div className="text-center py-12">
            <div className="p-6 bg-destructive/10 border border-destructive/20 rounded-lg max-w-2xl mx-auto">
              <p className="text-destructive font-semibold mb-4 whitespace-pre-line">{error}</p>
              <div className="flex gap-3 justify-center">
                <button 
                  onClick={() => window.location.reload()} 
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                >
                  Retry
                </button>
                <button 
                  onClick={async () => {
                    try {
                      const testResponse = await fetch("http://localhost:5000/api/experts");
                      if (testResponse.ok) {
                        alert("Backend is reachable! The issue might be with the response format.");
                      } else {
                        alert(`Backend responded with status: ${testResponse.status}`);
                      }
                    } catch (e) {
                      alert(`Cannot reach backend: ${e.message}\n\nMake sure to run: cd vriddhi-backend && python app.py`);
                    }
                  }}
                  className="px-6 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition-opacity"
                >
                  Test Connection
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12 animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">{t("experts.title")}</h1>
          </div>
          <p className="text-lg text-muted-foreground">Connect with certified agricultural specialists</p>
        </div>
        
        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-border bg-card rounded-t-lg px-4">
            <nav className="flex space-x-2 overflow-x-auto">
              {categories.map(category => (
                <Tab key={category.key} label={category.label} isActive={activeTab === category.key} onClick={() => setActiveTab(category.key)} />
              ))}
            </nav>
          </div>
        </div>

        {/* Experts Grid */}
        {filteredExperts.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-block p-6 bg-muted rounded-full mb-4">
              <User className="w-12 h-12 text-muted-foreground" />
            </div>
            <p className="text-lg text-muted-foreground">No experts found in this category.</p>
            <p className="text-sm text-muted-foreground mt-2">Try selecting a different category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExperts.map((expert, index) => (
              <div key={expert.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <ExpertCard expert={expert} onViewProfile={() => handleViewProfile(expert)} />
              </div>
            ))}
          </div>
        )}

        <ExpertProfileModal expert={selectedExpert} isOpen={!!selectedExpert} onClose={handleCloseModal} />
      </div>
    </div>
  );
};

export default ExpertDirectoryPage;
