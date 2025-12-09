import React, { useEffect, useState } from 'react';
import { User, Phone, Video, MessageSquare, Calendar, Loader2, RefreshCw } from 'lucide-react';
import ExpertSchedulingModal from '../components/ExpertSchedulingModal';
import { useTranslation } from 'react-i18next';
import { getExperts } from '../api';

const ExpertsPage = () => {
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [showScheduler, setShowScheduler] = useState(false);
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { t } = useTranslation();

  useEffect(() => {
    loadExperts();
  }, []);

  const loadExperts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getExperts();
      if (response.status === 'success' && Array.isArray(response.data)) {
        setExperts(response.data);
      } else {
        throw new Error(response.message || 'Unable to load experts');
      }
    } catch (err) {
      console.error('Failed to load experts:', err);
      setError(err.message || 'Unable to load experts');
      setExperts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSchedule = (expert) => {
    setSelectedExpert(expert);
    setShowScheduler(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-4xl font-bold text-gray-800">{t('nav.experts')}</h1>
          <div className="flex gap-2">
            <button
              onClick={loadExperts}
              disabled={loading}
              className="bg-gray-200 text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-300 transition flex items-center gap-2 disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
              Refresh
            </button>
            <button
              onClick={() => alert('Viewing bookings...')}
              className="bg-secondary text-white px-4 py-2 rounded-lg hover:bg-secondary/90 transition flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              {t('experts.viewBookings')}
            </button>
          </div>
        </div>
        <p className="text-gray-600 mb-8">
          {t('experts.description')}
        </p>

        {error && (
          <div className="mb-4 p-4 rounded-lg bg-red-50 border border-red-200 text-red-800">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center gap-3 text-gray-600">
            <Loader2 className="w-5 h-5 animate-spin" />
            Loading experts...
          </div>
        ) : experts.length === 0 ? (
          <div className="p-6 bg-gray-50 border border-dashed border-gray-200 rounded-xl text-center text-gray-600">
            No experts available right now. Try refreshing.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experts.map((expert) => (
              <ExpertCard
                key={expert.id}
                expert={expert}
                onSchedule={() => handleSchedule(expert)}
              />
            ))}
          </div>
        )}

        <div className="mt-8 bg-blue-50 p-6 rounded-lg border border-blue-200">
          <h3 className="text-lg font-bold text-blue-900 mb-2">
            💬 {t('experts.quickHelpTitle')}
          </h3>
          <p className="text-blue-800 mb-4">
            {t('experts.quickHelpDescription')}
          </p>
          <button
            onClick={() => window.botpress?.open?.()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            {t('experts.openQuickHelp')}
          </button>
        </div>
      </div>

      {showScheduler && (
        <ExpertSchedulingModal
          isOpen={showScheduler}
          onClose={() => setShowScheduler(false)}
          expert={selectedExpert}
        />
      )}
    </div>
  );
};

const ExpertCard = ({ expert, onSchedule }) => {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold">
          {expert.name.charAt(0)}
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">{expert.name}</h3>
          <p className="text-sm text-gray-600">{expert.category}</p>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <p className="text-sm text-gray-600">
          <strong>{t('experts.experience')}:</strong> {expert.experience}
        </p>
        <p className="text-sm text-gray-600">
          <strong>{t('experts.location')}:</strong> {expert.location}
        </p>
        <p className="text-sm text-gray-600">
          <strong>{t('experts.specialization')}:</strong> {expert.specialization}
        </p>
        <p className="text-sm">
          ⭐ <strong>{expert.rating}</strong> / 5.0
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onSchedule}
          className="flex-1 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition flex items-center justify-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          {t('experts.schedule')}
        </button>
        <button className="p-2 border-2 border-primary text-primary rounded-lg hover:bg-primary/10">
          <Phone className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default ExpertsPage;