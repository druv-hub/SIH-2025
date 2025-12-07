# env_service.py

from weather_service import get_weather_for_current_location
from other_services import get_current_season, get_soil_type

def get_environment_package():
    """
    Unified environment info for:
    - frontend auto-fill
    - backend farm creation
    - AI crop recommendation
    """

    weather = get_weather_for_current_location()

    lat = weather.get("coord", {}).get("lat")
    lon = weather.get("coord", {}).get("lon")

    season = get_current_season()
    soil = get_soil_type(lat, lon)

    return {
        "weather": weather,
        "season": season,
        "soil": soil
    }
