import React, { useState, useEffect } from 'react';
import Card from './Card';
import { getCropRecommendations, getEnvironment } from '../api';

const AiRecommendation = ({ soil, season, farmSize, location }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [factorsUsed, setFactorsUsed] = useState(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      setError(null);

      try {
        // First, get environment data (temperature, rainfall) if not provided
        let envData = null;
        let temperature = null;
        let rainfall = null;

        let detectedSeason = season;
        
        try {
          envData = await getEnvironment();
          const data = envData.data || envData;
          const weather = data.weather || {};
          const main = weather.main || {};
          const rain = weather.rain || {};

          // Get season from environment data if not provided as prop
          if (!detectedSeason) {
            detectedSeason = data.season || null;
          }

          // Get temperature from weather API (convert Kelvin to Celsius if needed)
          temperature = main.temp;
          if (temperature > 100) {
            temperature = temperature - 273.15; // Convert Kelvin to Celsius
          }

          // Get rainfall (could be in rain.1h or rain.3h)
          rainfall = rain["1h"] || rain["3h"] || 0;
        } catch (envError) {
          console.warn("Could not fetch environment data:", envError);
          // Use defaults if environment fetch fails
          temperature = 25.0;
          rainfall = 0.0;
        }

        // Prepare payload for crop recommendation
        const payload = {
          soil: soil || null,
          season: detectedSeason || null,
          temperature: temperature,
          rainfall: rainfall,
          farm_size: farmSize || 10.0,
          location: location || null
        };

        // Call the AI recommendation API
        const response = await getCropRecommendations(payload);
        
        if (response.data && response.data.recommendations) {
          setRecommendations(response.data.recommendations);
          setFactorsUsed(response.data.factors_used);
        } else {
          setError("No recommendations available");
        }
      } catch (err) {
        console.error("Failed to fetch crop recommendations:", err);
        setError("Failed to load AI recommendations. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    // Only fetch if we have minimum required data
    if (soil || season) {
      fetchRecommendations();
    } else {
      // If no data provided, still try to fetch with environment defaults
      fetchRecommendations();
    }
  }, [soil, season, farmSize, location]);

  if (loading) {
    return (
      <Card>
        <h2 className="text-2xl font-semibold mb-4">AI Crop Recommendations</h2>
        <div className="text-center py-8">
          <p className="text-gray-600">Analyzing soil, season, and weather conditions...</p>
          <div className="mt-4 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto mt-2"></div>
          </div>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <h2 className="text-2xl font-semibold mb-4">AI Crop Recommendations</h2>
        <div className="text-center py-8">
          <p className="text-red-600">{error}</p>
        </div>
      </Card>
    );
  }

  if (!recommendations || recommendations.length === 0) {
    return (
      <Card>
        <h2 className="text-2xl font-semibold mb-4">AI Crop Recommendations</h2>
        <div className="text-center py-8">
          <p className="text-gray-600">No recommendations available for the current conditions.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <h2 className="text-2xl font-semibold mb-4">AI Crop Recommendations</h2>
      
      {factorsUsed && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg text-sm text-gray-700">
          <p className="font-semibold mb-1">Based on:</p>
          <p>Soil: {factorsUsed.soil} | Season: {factorsUsed.season}</p>
          <p>Temperature: {factorsUsed.temperature?.toFixed(1)}°C | Rainfall: {factorsUsed.rainfall?.toFixed(1)}mm</p>
        </div>
      )}

      <div className="space-y-4">
        {recommendations.map((rec, index) => (
          <Card key={index} className={index === 0 ? 'bg-green-50 border-2 border-green-200' : ''}>
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold">{rec.crop}</h3>
              <span className={`font-semibold ${index === 0 ? 'text-green-600' : 'text-gray-600'}`}>
                {rec.confidence}% Confidence
              </span>
            </div>
            <p className="text-gray-600 mt-1 text-sm">{rec.reason}</p>
          </Card>
        ))}
      </div>
    </Card>
  );
};

export default AiRecommendation;
