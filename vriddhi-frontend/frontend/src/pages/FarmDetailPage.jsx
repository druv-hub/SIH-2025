import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Card from '../components/Card';
import Tab from '../components/Tab';
import Breadcrumb from '../components/Breadcrumb';
import CostsTab from '../components/CostsTab';
import AnimalsTab from '../components/AnimalsTab';
import Button from '../components/Button';
import Input from '../components/Input';
import ProduceSellingSection from '../components/ProduceSellingSection';
import { getFarm, getWeather, updateFarm, deleteFarm } from "../api";
import Modal from '../components/Modal';
import { Trash2 } from 'lucide-react';
import Spinner from '../components/Spinner';

const FarmDetailPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();

  const [activeTab, setActiveTab] = React.useState("overview");
  const [isEditing, setIsEditing] = React.useState(false);

  const [farm, setFarm] = React.useState(null);
  const [editedFarm, setEditedFarm] = React.useState(null);

  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [saving, setSaving] = React.useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = React.useState(false);
  const navigate = useNavigate();

  const [weather, setWeather] = React.useState(null);

  const loadFarmData = async () => {
    try {
      setLoading(true);
      const res = await getFarm(id);
      setFarm(res.data);
      setEditedFarm(res.data);
    } catch (err) {
      setError("Farm not found");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    loadFarmData();
    getWeather().then(res => setWeather(res.data));
  }, [id]);

    const handleDelete = async () => {
    setSaving(true);
    try {
      await deleteFarm(id);
      setDeleteModalOpen(false);
      navigate('/dashboard');
    } catch (err) {
      console.error("Failed to delete farm", err);
      // Optionally, show an error message to the user
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateFarm(id, editedFarm);
      setFarm(editedFarm);
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to save farm", err);
      // Optionally, show an error message to the user
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 flex justify-center items-center h-screen"><Spinner size="lg" /></div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-600">{error}</div>;
  }

  if (!farm) {
    return <div className="p-8 text-center">{t("farm_detail.not_found")}</div>;
  }

  const breadcrumbPaths = [
    { name: t("nav_dashboard"), path: "/dashboard" },
    { name: farm.name, path: `/farm/${farm.id}` },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="mb-6">
          <Breadcrumb paths={breadcrumbPaths} />
        </div>

        <Card className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div className="flex-1">
              {isEditing ? (
                <Input
                  value={editedFarm.name}
                  onChange={(e) => setEditedFarm({ ...editedFarm, name: e.target.value })}
                  className="text-2xl sm:text-4xl font-bold mb-2"
                />
              ) : (
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-2 break-words">{farm.name}</h1>
              )}

              {isEditing ? (
                <Input
                  value={editedFarm.location}
                  onChange={(e) => setEditedFarm({ ...editedFarm, location: e.target.value })}
                  className="text-base sm:text-lg"
                />
              ) : (
                <p className="text-base sm:text-lg text-muted-foreground">{farm.location}</p>
              )}
            </div>

            <div className="mt-4 sm:mt-0 flex-shrink-0 flex items-center gap-2">
              {!isEditing ? (
                <React.Fragment>
                  <Button variant="destructiveOutline" onClick={() => setDeleteModalOpen(true)} className="flex items-center gap-2">
                    <Trash2 size={16} />
                    <span className="hidden sm:inline">{t("farm_detail.delete")}</span>
                  </Button>
                  <Button onClick={() => setIsEditing(true)}>{t("farm_detail.edit_farm")}</Button>
                </React.Fragment>
              ) : (
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => { setIsEditing(false); setEditedFarm(farm); }}>
                    {t("farm_detail.cancel")}
                  </Button>
                  <Button onClick={handleSave} disabled={saving}>
                    {saving ? <Spinner size="sm" /> : t("farm_detail.save_changes")}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Card>

        <div className="mb-6">
          <div className="border-b border-border bg-card rounded-t-lg px-2 sm:px-4 overflow-x-auto">
            <nav className="flex space-x-1 sm:space-x-2 whitespace-nowrap">
              <Tab label={t("farm_detail.overview")} isActive={activeTab === "overview"} onClick={() => setActiveTab("overview")} />
              <Tab label={t("farm_detail.costs")} isActive={activeTab === "costs"} onClick={() => setActiveTab("costs")} />
              <Tab label={t("farm_detail.animals")} isActive={activeTab === "animals"} onClick={() => setActiveTab("animals")} />
              <Tab label={t("farm_detail.weather")} isActive={activeTab === "weather"} onClick={() => setActiveTab("weather")} />
            </nav>
          </div>

          <div className="mt-0">
            {activeTab === "overview" && (
              <Card className="rounded-t-none">
                <h3 className="text-xl sm:text-2xl font-bold mb-6 text-foreground">{t("farm_detail.farm_details")}</h3>
                {isEditing ? (
                  <div className="space-y-6">
                    {/* Editing inputs */}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                    <InfoBox label={t("farm_detail.size")} value={`${farm.size} ${t("farm_detail.acres")}`} />
                    <InfoBox label={t("farm_detail.main_crop")} value={farm.crops?.[0] || "—"} />
                    <InfoBox label={t("farm_detail.soil_type")} value={farm.soil} />
                  </div>
                )}
              </Card>
            )}

            {activeTab === "costs" && <CostsTab farm={farm} />}
            {activeTab === "animals" && <AnimalsTab animals={farm.animals} />}
            
            {activeTab === "weather" && (
              <Card className="rounded-t-none">
                <h3 className="text-xl sm:text-2xl font-bold mb-6 text-foreground">{t("farm_detail.weather_info")}</h3>
                {!weather ? <Spinner /> : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InfoBox label={t("farm_detail.city")} value={weather.city} highlight />
                    <InfoBox label={t("farm_detail.temperature")} value={`${weather.temperature}°C`} highlight />
                    <InfoBox label={t("farm_detail.feels_like")} value={`${weather.feels_like}°C`} />
                    <InfoBox label={t("farm_detail.humidity")} value={`${weather.humidity}%`} />
                    <div className="sm:col-span-2">
                      <InfoBox label={t("farm_detail.condition")} value={weather.condition} />
                    </div>
                  </div>
                )}
              </Card>
            )}
          </div>
        </div>

        <div className="mt-8">
          <ProduceSellingSection crop={farm.crops?.[0]} />
        </div>

        <Modal isOpen={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)}>
          <h2 className="text-2xl font-bold mb-4 text-destructive">{t("farm_detail.confirm_delete_title")}</h2>
          <p className="text-muted-foreground mb-6">
            {t("farm_detail.confirm_delete_message", { farmName: farm.name })}
          </p>
          <div className="mt-6 flex justify-end space-x-4">
            <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>
              {t("farm_detail.cancel")}
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={saving}>
              {saving ? <Spinner size="sm" /> : t("farm_detail.confirm_delete")}
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

const InfoBox = ({ label, value, highlight = false }) => (
  <div className={`p-4 rounded-lg ${highlight ? 'bg-primary/10' : 'bg-muted/50'} border border-border`}>
    <p className="text-sm text-muted-foreground mb-1">{label}</p>
    <p className="text-xl sm:text-2xl font-bold text-foreground truncate">{value}</p>
  </div>
);

export default FarmDetailPage;
