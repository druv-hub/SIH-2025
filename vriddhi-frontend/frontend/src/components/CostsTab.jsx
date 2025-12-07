import React, { useState, useEffect, useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import Card from './Card';
import Button from './Button';
import { calculateCosts } from '../api';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28bF4'];

const CostsTab = ({ farm }) => {
  const [costs, setCosts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [includedCosts, setIncludedCosts] = useState({
    labor: true,
    seeds: true,
    equipment: true,
    animals: true,
    fertilizer: false,
  });

  useEffect(() => {
    const fetchCosts = async () => {
      if (!farm) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Helper function to convert animals to array format
        const convertAnimalsToArray = (animals) => {
          if (Array.isArray(animals)) {
            return animals;
          }
          if (animals && typeof animals === 'object') {
            // Convert object like {Cow: 2, Goat: 1} to ["Cow", "Cow", "Goat"]
            return Object.keys(animals).reduce((acc, key) => {
              const count = animals[key];
              if (count > 0) {
                return [...acc, ...Array(count).fill(key)];
              }
              return acc;
            }, []);
          }
          return [];
        };

        // Prepare payload based on farm data
        const payload = {
          farm_size: farm.size || 0,
          crop_type: farm.crops?.[0] || 'Wheat', // Use first crop or default
          selected_equipment: farm.equipment || [],
          owned_equipment: [], // Can be enhanced later to track owned equipment
          animals: convertAnimalsToArray(farm.animals),
        };

        console.log('Calculating costs with payload:', payload);

        const response = await calculateCosts(payload);
        const costData = response.data || response;

        // Transform backend response to frontend format
        const transformedCosts = {
          labor: {
            name: 'Labor',
            value: costData.labor?.cost || 0,
            details: costData.labor || {},
            included: includedCosts.labor,
          },
          seeds: {
            name: 'Seeds',
            value: costData.seeds?.cost || 0,
            details: costData.seeds || {},
            included: includedCosts.seeds,
          },
          equipment: {
            name: 'Equipment',
            value: costData.equipment?.total_cost || 0,
            details: costData.equipment || {},
            included: includedCosts.equipment,
          },
          animals: {
            name: 'Animal Care',
            value: costData.animals?.total || 0,
            details: costData.animals || {},
            included: includedCosts.animals,
          },
          fertilizer: {
            name: 'Fertilizer',
            value: 0, // Not calculated by backend, can be added later
            details: {},
            included: includedCosts.fertilizer,
          },
        };

        setCosts(transformedCosts);
      } catch (err) {
        console.error('Failed to calculate costs:', err);
        setError(`Failed to calculate costs: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchCosts();
  }, [farm]);

  const handleCostToggle = (costKey) => {
    setIncludedCosts(prev => ({
      ...prev,
      [costKey]: !prev[costKey],
    }));
    
    // Update costs state
    if (costs) {
      setCosts(prev => ({
        ...prev,
        [costKey]: {
          ...prev[costKey],
          included: !prev[costKey].included,
        },
      }));
    }
  };

  const chartData = useMemo(() => {
    if (!costs) return [];
    return Object.values(costs).filter(cost => cost.included && cost.value > 0);
  }, [costs, includedCosts]);

  const totalCost = useMemo(() => {
    return chartData.reduce((sum, item) => sum + item.value, 0);
  }, [chartData]);

  if (loading) {
    return (
      <Card className="rounded-t-none">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
            <p className="text-muted-foreground">Calculating costs based on your farm parameters...</p>
          </div>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="rounded-t-none">
        <div className="p-6 bg-destructive/10 border border-destructive/20 rounded-lg">
          <p className="text-destructive font-semibold">{error}</p>
          <Button 
            variant="outline" 
            onClick={() => window.location.reload()} 
            className="mt-4"
          >
            Retry
          </Button>
        </div>
      </Card>
    );
  }

  if (!costs) {
    return (
      <Card className="rounded-t-none">
        <p className="text-muted-foreground">No cost data available for this farm.</p>
      </Card>
    );
  }

  const costsArray = Object.entries(costs).map(([key, value]) => ({
    key,
    ...value,
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="rounded-t-none">
        <div className="mb-4">
          <h3 className="text-2xl font-bold text-foreground mb-2">Cost Breakdown</h3>
          <p className="text-sm text-muted-foreground">
            Based on {farm?.size || 0} acres, {farm?.crops?.[0] || 'N/A'} crop, and selected equipment
          </p>
        </div>
        <div className="space-y-3">
          {costsArray.map((cost) => (
            <div key={cost.key} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <label className="flex items-center flex-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={cost.included}
                  onChange={() => handleCostToggle(cost.key)}
                  className="h-4 w-4 text-primary border-border rounded focus:ring-primary focus:ring-offset-2"
                />
                <div className="ml-3 flex-1">
                  <span className="text-foreground font-medium">{cost.name}</span>
                  {cost.details && Object.keys(cost.details).length > 0 && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {cost.key === 'labor' && cost.details.workers && (
                        `${cost.details.workers} workers × ${cost.details.days} days`
                      )}
                      {cost.key === 'seeds' && cost.details.kg && (
                        `${cost.details.kg} kg seeds`
                      )}
                      {cost.key === 'equipment' && cost.details.items && (
                        `${cost.details.items.length} equipment items`
                      )}
                      {cost.key === 'animals' && cost.details.breakdown && (
                        `${Object.keys(cost.details.breakdown).length} animal types`
                      )}
                    </p>
                  )}
                </div>
              </label>
              <span className="font-semibold text-foreground ml-4">
                ₹{cost.value.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
          <hr className="my-4 border-border" />
          <div className="flex justify-between items-center p-3 bg-primary/5 rounded-lg">
            <span className="text-lg font-bold text-foreground">Total:</span>
            <span className="text-2xl font-bold text-primary">₹{totalCost.toLocaleString('en-IN')}</span>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <Button variant="outline" onClick={() => window.print()}>
            Print / Export
          </Button>
          <Button 
            variant="secondary" 
            onClick={async () => {
              // Recalculate costs
              setLoading(true);
              
              // Helper function to convert animals to array format
              const convertAnimalsToArray = (animals) => {
                if (Array.isArray(animals)) {
                  return animals;
                }
                if (animals && typeof animals === 'object') {
                  return Object.keys(animals).reduce((acc, key) => {
                    const count = animals[key];
                    if (count > 0) {
                      return [...acc, ...Array(count).fill(key)];
                    }
                    return acc;
                  }, []);
                }
                return [];
              };
              
              const payload = {
                farm_size: farm.size || 0,
                crop_type: farm.crops?.[0] || 'Wheat',
                selected_equipment: farm.equipment || [],
                owned_equipment: [],
                animals: convertAnimalsToArray(farm.animals),
              };
              try {
                const response = await calculateCosts(payload);
                const costData = response.data || response;
                const transformedCosts = {
                  labor: { name: 'Labor', value: costData.labor?.cost || 0, details: costData.labor || {}, included: includedCosts.labor },
                  seeds: { name: 'Seeds', value: costData.seeds?.cost || 0, details: costData.seeds || {}, included: includedCosts.seeds },
                  equipment: { name: 'Equipment', value: costData.equipment?.total_cost || 0, details: costData.equipment || {}, included: includedCosts.equipment },
                  animals: { name: 'Animal Care', value: costData.animals?.total || 0, details: costData.animals || {}, included: includedCosts.animals },
                  fertilizer: { name: 'Fertilizer', value: 0, details: {}, included: includedCosts.fertilizer },
                };
                setCosts(transformedCosts);
              } catch (err) {
                setError(`Failed to recalculate: ${err.message}`);
              } finally {
                setLoading(false);
              }
            }}
          >
            Recalculate
          </Button>
        </div>
      </Card>
      <Card className="rounded-t-none flex flex-col items-center justify-center">
        <h3 className="text-xl font-semibold mb-4 text-foreground">Cost Distribution</h3>
        {chartData.length > 0 ? (
          <PieChart width={300} height={300}>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
            <Legend />
          </PieChart>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No costs selected to display</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default CostsTab;
