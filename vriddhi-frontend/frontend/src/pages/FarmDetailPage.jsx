import React from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Card from '../components/Card';
import Tab from '../components/Tab';
import Breadcrumb from '../components/Breadcrumb';
import CostsTab from '../components/CostsTab';
import AnimalsTab from '../components/AnimalsTab';
import Button from '../components/Button';
import Input from '../components/Input';
import ProduceSellingSection from '../components/ProduceSellingSection';
import { getFarm, getWeather } from "../api";

const FarmDetailPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();

  const [activeTab, setActiveTab] = React.useState("overview");
  const [isEditing, setIsEditing] = React.useState(false);

  const [farm, setFarm] = React.useState(null);
  const [editedFarm, setEditedFarm] = React.useState(null);

  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const [weather, setWeather] = React.useState(null);
  const [weatherLoading, setWeatherLoading] = React.useState(true);
  const [weatherError, setWeatherError] = React.useState(null);


  // --- Fetch farm from backend ---
  React.useEffect(() => {
    async function loadFarm() {
      try {
        // 1️⃣ Fetch farm
        const res = await getFarm(id);
        setFarm(res.data);
        setEditedFarm(res.data);

        // 2️⃣ Fetch weather
        const weatherRes = await getWeather();
        setWeather(weatherRes.data); // ⭐ store weather data

      } catch (err) {
        setError("Farm not found");
      } finally {
        setLoading(false);
      }
    }

    loadFarm();
  }, [id]);


  // --- Fetch weather data ---
  // This useEffect is now redundant since weather is fetched with the farm data.
  // You can remove it to avoid a second API call.
  /*
  React.useEffect(() => {
    async function loadWeather() {
      try {
        const weatherRes = await getWeather();

        if (weatherRes.status === "success") {
          setWeather(weatherRes.data);
        } else {
          setWeatherError("Failed to load weather");
        }
      } catch (err) {
        setWeatherError("Weather fetch failed");
      } finally {
        setWeatherLoading(false);
      }
    }

    loadWeather();
  }, []);
  */


  // --- Render states ---
  if (loading) {
    return <div className="p-8 text-gray-700">{t("farm_detail.loading")}</div>;
  }

  if (error) {
    return <div className="p-8 text-red-600">{error}</div>;
  }

  if (!farm) {
    return <div className="p-8">{t("farm_detail.not_found")}</div>;
  }

  const breadcrumbPaths = [
    { name: t("nav_dashboard"), path: "/dashboard" },
    { name: farm.name, path: `/farm/${farm.id}` },
  ];

  // --- Save handler (TODO: connect PUT API) ---
  const handleSave = () => {
    console.log("Saving farm changes:", editedFarm);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb paths={breadcrumbPaths} />
        </div>

        {/* Header Section */}
        <Card className="mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <div className="flex-1">
              {isEditing ? (
                <Input
                  value={editedFarm.name}
                  onChange={(e) =>
                    setEditedFarm({ ...editedFarm, name: e.target.value })
                  }
                  className="text-4xl font-bold mb-2"
                />
              ) : (
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">{farm.name}</h1>
              )}

              {isEditing ? (
                <Input
                  value={editedFarm.location}
                  onChange={(e) =>
                    setEditedFarm({ ...editedFarm, location: e.target.value })
                  }
                  className="text-lg"
                />
              ) : (
                <p className="text-lg text-muted-foreground">{farm.location}</p>
              )}
            </div>

            <div>
              {!isEditing ? (
                <Button onClick={() => setIsEditing(true)}>{t("farm_detail.edit_farm")}</Button>
              ) : (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsEditing(false);
                      setEditedFarm(farm);
                    }}
                  >
                    {t("farm_detail.cancel")}
                  </Button>
                  <Button onClick={handleSave}>{t("farm_detail.save_changes")}</Button>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-border bg-card rounded-t-lg px-4">
            <nav className="flex space-x-2">
              <Tab label={t("farm_detail.overview")} isActive={activeTab === "overview"} onClick={() => setActiveTab("overview")} />
              <Tab label={t("farm_detail.costs")} isActive={activeTab === "costs"} onClick={() => setActiveTab("costs")} />
              <Tab label={t("farm_detail.animals")} isActive={activeTab === "animals"} onClick={() => setActiveTab("animals")} />
              <Tab label={t("farm_detail.weather")} isActive={activeTab === "weather"} onClick={() => setActiveTab("weather")} />
            </nav>
          </div>

          <div className="mt-0">
            {/* ------- OVERVIEW TAB ------- */}
            {activeTab === "overview" && (
              <Card className="rounded-t-none">
                <h3 className="text-2xl font-bold mb-6 text-foreground">{t("farm_detail.farm_details")}</h3>

                {isEditing ? (
                  <div className="space-y-6">
                    <Input
                      label={t("farm_detail.size_acres")}
                      type="number"
                      value={editedFarm.size}
                      onChange={(e) =>
                        setEditedFarm({ ...editedFarm, size: parseFloat(e.target.value) })
                      }
                    />

                    <Input
                      label={t("farm_detail.main_crop")}
                      value={editedFarm.crops?.[0] || ""}
                      onChange={(e) =>
                        setEditedFarm({
                          ...editedFarm,
                          crops: [e.target.value],
                        })
                      }
                    />

                    <Input
                      label={t("farm_detail.soil_type")}
                      value={editedFarm.soil}
                      onChange={(e) =>
                        setEditedFarm({ ...editedFarm, soil: e.target.value })
                      }
                    />
                  </div>
                ) : (
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="p-4 rounded-lg bg-muted/50 border border-border">
                      <p className="text-sm text-muted-foreground mb-1">{t("farm_detail.size")}</p>
                      <p className="text-2xl font-bold text-foreground">{farm.size} {t("farm_detail.acres")}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50 border border-border">
                      <p className="text-sm text-muted-foreground mb-1">{t("farm_detail.main_crop")}</p>
                      <p className="text-2xl font-bold text-foreground">{farm.crops?.[0] || "—"}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50 border border-border">
                      <p className="text-sm text-muted-foreground mb-1">{t("farm_detail.soil_type")}</p>
                      <p className="text-2xl font-bold text-foreground">{farm.soil}</p>
                    </div>
                  </div>
                )}
              </Card>
            )}

          {/* ------- COSTS TAB ------- */}
          {activeTab === "costs" && <CostsTab farm={farm} />}

            {/* ------- ANIMALS TAB ------- */}
            {activeTab === "animals" && <AnimalsTab animals={farm.animals} />}
            
            {/* ------- WEATHER TAB ------- */}
            {activeTab === "weather" && (
              <Card className="rounded-t-none">
                <h3 className="text-2xl font-bold mb-6 text-foreground">{t("farm_detail.weather_info")}</h3>

                {weatherLoading && <p className="text-muted-foreground">{t("farm_detail.loading_weather")}</p>}
                {weatherError && <p className="text-destructive">{t("farm_detail.weather_failed")}</p>}

                {weather && (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-accent)]/10 border border-[var(--color-primary)]/20">
                      <p className="text-sm text-muted-foreground mb-1">{t("farm_detail.city")}</p>
                      <p className="text-xl font-semibold text-foreground">{weather.city}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-gradient-to-br from-[var(--color-accent)]/10 to-[var(--color-secondary)]/10 border border-[var(--color-accent)]/20">
                      <p className="text-sm text-muted-foreground mb-1">{t("farm_detail.temperature")}</p>
                      <p className="text-xl font-semibold text-foreground">{weather.temperature}°C</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50 border border-border">
                      <p className="text-sm text-muted-foreground mb-1">{t("farm_detail.feels_like")}</p>
                      <p className="text-xl font-semibold text-foreground">{weather.feels_like}°C</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50 border border-border">
                      <p className="text-sm text-muted-foreground mb-1">{t("farm_detail.humidity")}</p>
                      <p className="text-xl font-semibold text-foreground">{weather.humidity}%</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50 border border-border md:col-span-2">
                      <p className="text-sm text-muted-foreground mb-1">{t("farm_detail.condition")}</p>
                      <p className="text-xl font-semibold text-foreground">{weather.condition}</p>
                    </div>
                  </div>
                )}
              </Card>
            )}

          </div>
        </div>

        {/* Produce Section */}
        <div className="mt-8">
          <ProduceSellingSection crop={farm.crops?.[0]} />
        </div>

      </div>
    </div>
  );
};

export default FarmDetailPage;
