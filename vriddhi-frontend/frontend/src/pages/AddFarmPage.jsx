import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Ruler, 
  Sprout, 
  Cloud, 
  Calendar, 
  Wrench, 
  Calculator,
  CheckCircle2,
  Plus,
  Minus,
  TrendingUp
} from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import Select from '../components/Select';
import EquipmentCard from '../components/EquipmentCard';
import AiRecommendation from '../components/AiRecommendation';
import CostSummary from '../components/CostSummary';
import Modal from '../components/Modal';
import ErrorMessage from '../components/ErrorMessage';
import { calculateCosts, getEquipment, createFarm, getEnvironment } from "../api";
import { useTranslation } from "react-i18next";
import { useNavigate } from 'react-router-dom';

// Animal configuration with icons and emojis
const ANIMALS = [
  { id: 'cow', name: 'Cow', emoji: '🐄', category: 'livestock', color: 'from-brown-400 to-brown-600' },
  { id: 'buffalo', name: 'Buffalo', emoji: '🐃', category: 'livestock', color: 'from-gray-600 to-gray-800' },
  { id: 'goat', name: 'Goat', emoji: '🐐', category: 'livestock', color: 'from-gray-400 to-gray-600' },
  { id: 'sheep', name: 'Sheep', emoji: '🐑', category: 'livestock', color: 'from-white to-gray-200' },
  { id: 'pig', name: 'Pig', emoji: '🐷', category: 'livestock', color: 'from-pink-300 to-pink-500' },
  { id: 'chicken', name: 'Chicken', emoji: '🐔', category: 'poultry', color: 'from-red-300 to-red-500' },
  { id: 'duck', name: 'Duck', emoji: '🦆', category: 'poultry', color: 'from-yellow-300 to-yellow-500' },
  { id: 'turkey', name: 'Turkey', emoji: '🦃', category: 'poultry', color: 'from-orange-300 to-orange-500' },
  { id: 'rabbit', name: 'Rabbit', emoji: '🐰', category: 'small', color: 'from-gray-200 to-gray-400' },
  { id: 'fish', name: 'Fish', emoji: '🐟', category: 'aquatic', color: 'from-blue-300 to-blue-500' },
  { id: 'bee', name: 'Bee', emoji: '🐝', category: 'small', color: 'from-yellow-300 to-yellow-500' },
  { id: 'horse', name: 'Horse', emoji: '🐴', category: 'livestock', color: 'from-amber-400 to-amber-600' },
  { id: 'donkey', name: 'Donkey', emoji: '🫏', category: 'livestock', color: 'from-gray-500 to-gray-700' },
  { id: 'camel', name: 'Camel', emoji: '🐪', category: 'livestock', color: 'from-amber-300 to-amber-500' },
];

const ANIMAL_CATEGORIES = [
  { id: 'all', name: 'All Animals', icon: '🐾' },
  { id: 'livestock', name: 'Livestock', icon: '🐄' },
  { id: 'poultry', name: 'Poultry', icon: '🐔' },
  { id: 'small', name: 'Small Animals', icon: '🐰' },
  { id: 'aquatic', name: 'Aquatic', icon: '🐟' },
];

const AddFarmPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [farmName, setFarmName] = useState('');
  const [location, setLocation] = useState('');
  const [size, setSize] = useState('');
  const [soilType, setSoilType] = useState('alluvial');
  const [selectedEquipment, setSelectedEquipment] = useState([]);
  const [activeAnimalCategory, setActiveAnimalCategory] = useState('all');
  const [animalCounts, setAnimalCounts] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [costResults, setCostResults] = useState(null);
  const [equipmentList, setEquipmentList] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    getEquipment().then((res) => {
      setEquipmentList(res.data || res);
    });

    // Auto-detect location from environment if available
    getEnvironment().then((res) => {
      const envData = res.data || res;
      const weather = envData.weather || {};
      const coord = weather.coord || {};
      
      if (weather.name && weather.sys?.country) {
        setLocation(`${weather.name}, ${weather.sys.country}`);
      } else if (coord.lat && coord.lon) {
        setLocation(`${coord.lat.toFixed(2)}, ${coord.lon.toFixed(2)}`);
      }
    }).catch((err) => {
      console.warn("Could not auto-detect location:", err);
    });
  }, []);

  // Calculate progress
  useEffect(() => {
    let completed = 0;
    if (farmName) completed++;
    if (location) completed++;
    if (size) completed++;
    if (soilType) completed++;
    if (selectedEquipment.length > 0) completed++;
    if (Object.values(animalCounts).some(count => count > 0)) completed++;
    setProgress((completed / 6) * 100);
  }, [farmName, location, size, soilType, selectedEquipment, animalCounts]);

  const validateForm = () => {
    const newErrors = {};
    if (!farmName) newErrors.farmName = t("add_farm.farm_name_required");
    if (!size) newErrors.size = t("add_farm.farm_size_required");
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateFarm = () => {
    if (!validateForm()) return;
    setIsModalOpen(true);
  };

  const toggleEquipment = (id) => {
    id = Number(id);
    setSelectedEquipment(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const updateAnimalCount = (animalId, delta) => {
    setAnimalCounts(prev => {
      const current = prev[animalId] || 0;
      const newCount = Math.max(0, current + delta);
      if (newCount === 0) {
        const { [animalId]: removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [animalId]: newCount };
    });
  };

  const getFilteredAnimals = () => {
    if (activeAnimalCategory === 'all') return ANIMALS;
    return ANIMALS.filter(animal => animal.category === activeAnimalCategory);
  };

  const getTotalAnimals = () => {
    return Object.values(animalCounts).reduce((sum, count) => sum + count, 0);
  };

  const getAnimalsArray = () => {
    return Object.entries(animalCounts).flatMap(([animalId, count]) => {
      const animal = ANIMALS.find(a => a.id === animalId);
      if (!animal) return [];
      return Array(count).fill(animal.name);
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Progress */}
        <div className="mb-8 animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">{t("add_farm.title")}</h1>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Setup Progress</span>
              <span className="text-sm font-semibold text-primary">{Math.round(progress)}%</span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
        
        {/* Basic Information */}
        <Card className="mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">{t("add_farm.section_basic")}</h2>
          </div>
          <div className="space-y-4">
            <div>
              <Input 
                placeholder={t("add_farm.farm_name")} 
                value={farmName} 
                onChange={(e) => setFarmName(e.target.value)}
                label="Farm Name"
              />
              <ErrorMessage message={errors.farmName} />
            </div>
            <div>
              <Input 
                placeholder={t("add_farm.location")} 
                value={location} 
                onChange={(e) => setLocation(e.target.value)}
                label={
                  <span className="flex items-center gap-2">
                    <MapPin size={14} />
                    Location
                  </span>
                }
              />
            </div>
            <div>
              <Input 
                type="number" 
                placeholder={t("add_farm.farm_size")} 
                value={size} 
                onChange={(e) => setSize(e.target.value)}
                label={
                  <span className="flex items-center gap-2">
                    <Ruler size={14} />
                    Farm Size (acres)
                  </span>
                }
              />
              <ErrorMessage message={errors.size} />
            </div>
          </div>
        </Card>

        {/* Environment */}
        <Card className="mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Cloud className="w-5 h-5 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">{t("add_farm.section_environment")}</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                <Sprout size={14} />
                Soil Type
              </label>
              <Select
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
                options={[
                  { value: 'alluvial', label: '🌾 Alluvial' },
                  { value: 'clay', label: '🏺 Clay' },
                  { value: 'sandy', label: '🏖️ Sandy' },
                  { value: 'loam', label: '🌱 Loam' },
                ]}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <Cloud size={14} />
                  Weather
                </label>
                <Input placeholder={t("add_farm.current_weather")} value="28°C, Sunny" readOnly className="bg-muted" />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <Calendar size={14} />
                  Season
                </label>
                <Input placeholder={t("add_farm.current_season")} value="Kharif (Monsoon)" readOnly className="bg-muted" />
              </div>
            </div>
          </div>
        </Card>

        {/* Equipment */}
        <Card className="mb-6 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
              <Wrench className="w-5 h-5 text-secondary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">{t("add_farm.section_equipment")}</h2>
            {selectedEquipment.length > 0 && (
              <span className="ml-auto px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                {selectedEquipment.length} selected
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {equipmentList.map((item, index) => (
              <div key={item.id} className="animate-fade-in-up" style={{ animationDelay: `${0.1 * index}s` }}>
                <EquipmentCard
                  name={item.name}
                  isSelected={selectedEquipment.includes(item.id)}
                  onSelect={() => toggleEquipment(item.id)}
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Animals */}
        <Card className="mb-6 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--color-accent)]/10 flex items-center justify-center">
                <span className="text-2xl">🐾</span>
              </div>
              <h2 className="text-2xl font-bold text-foreground">{t("add_farm.section_animals")}</h2>
            </div>
            {getTotalAnimals() > 0 && (
              <div className="px-4 py-2 bg-[var(--color-accent)]/10 text-[var(--color-accent)] rounded-full text-sm font-semibold flex items-center gap-2">
                <span>🐾</span>
                {getTotalAnimals()} {getTotalAnimals() === 1 ? 'animal' : 'animals'}
              </div>
            )}
          </div>

          {/* Animal Category Tabs */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              {ANIMAL_CATEGORIES.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveAnimalCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeAnimalCategory === category.id
                      ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  <span>{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Animal Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {getFilteredAnimals().map((animal, index) => {
              const count = animalCounts[animal.id] || 0;
              return (
                <div
                  key={animal.id}
                  className={`group relative p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer animate-fade-in-up ${
                    count > 0
                      ? 'border-primary bg-primary/5 shadow-lg scale-105'
                      : 'border-border bg-card hover:border-primary/30 hover:shadow-md'
                  }`}
                  style={{ animationDelay: `${0.05 * index}s` }}
                >
                  <div className="text-center">
                    <div className="text-5xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                      {animal.emoji}
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{animal.name}</h3>
                    
                    {/* Counter */}
                    <div className="flex items-center justify-center gap-2 mt-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          updateAnimalCount(animal.id, -1);
                        }}
                        className="w-8 h-8 rounded-full bg-muted hover:bg-destructive/10 text-foreground flex items-center justify-center transition-colors"
                        disabled={count === 0}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="text-xl font-bold text-primary min-w-[2rem] text-center">
                        {count}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          updateAnimalCount(animal.id, 1);
                        }}
                        className="w-8 h-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {count > 0 && (
                      <div className="mt-2 flex items-center justify-center gap-1 text-xs text-primary">
                        <CheckCircle2 size={12} />
                        <span>Selected</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
          <Button
            variant="primary"
            onClick={async () => {
              const payload = {
                farm_size: Number(size),
                crop_type: "Wheat",
                selected_equipment: selectedEquipment,
                owned_equipment: [],
                animals: getAnimalsArray(),
              };

              try {
                const res = await calculateCosts(payload);
                setCostResults(res.data);
              } catch (error) {
                console.error("Cost calculation failed:", error);
              }
            }}
            className="flex items-center gap-2"
          >
            <Calculator size={18} />
            {t("add_farm.calculate_costs")}
          </Button>
        </div>
          
        {/* AI Recommendation and Cost Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
            <AiRecommendation 
              soil={soilType} 
              season={null} 
              farmSize={size} 
              location={location}
            />
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: "0.7s" }}>
            <CostSummary results={costResults} />
          </div>
        </div>

        {/* Create Farm Button */}
        <div className="text-center animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
          <Button 
            variant="primary" 
            onClick={handleCreateFarm}
            className="px-8 py-4 text-lg flex items-center gap-2 mx-auto"
          >
            <TrendingUp size={20} />
            {t("add_farm.review_create")}
          </Button>
        </div>

        {/* Confirmation Modal */}
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <h2 className="text-2xl font-bold mb-4">Confirm Farm Creation</h2>
          <p className="text-muted-foreground mb-6">Are you sure you want to create "{farmName}"?</p>
          <div className="mt-6 flex justify-end space-x-4">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button
              variant="primary"
              onClick={async () => {
                const payload = {
                  name: farmName,
                  location: location,
                  soil: soilType,
                  size: Number(size),
                  crops: ["Wheat"],
                  equipment: selectedEquipment.map((id) => Number(id)),
                  animals: Object.entries(animalCounts).reduce((acc, [animalId, count]) => {
                    const animal = ANIMALS.find(a => a.id === animalId);
                    if (animal && count > 0) {
                      acc[animal.name] = count;
                    }
                    return acc;
                  }, {}),
                  costs: costResults
                    ? {
                        labor: costResults.labor.cost,
                        seeds: costResults.seeds.cost,
                        equipment: costResults.equipment.total_cost,
                        animals: costResults.animals.total,
                      }
                    : {
                        labor: 0,
                        seeds: 0,
                        equipment: 0,
                        animals: 0,
                      },
                };

                try {
                  const res = await createFarm(payload);
                  console.log("Farm created:", res);
                  setIsModalOpen(false);
                  alert("Farm created successfully!");
                  navigate('/dashboard');
                } catch (err) {
                  alert("Error creating farm: " + err.message);
                }
              }}
            >
              Confirm
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default AddFarmPage;
