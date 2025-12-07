import requests
import json
from config import OPENWEATHER_API_KEY, WEATHER_URL
from mock_gps import get_current_location

def get_weather_for_current_location():
    """
    Gets GPS coordinates (mock), calls OpenWeatherMap API, 
    and returns weather data (real or fallback to mock).
    """
    coords = get_current_location()
    lat, lon = coords["latitude"], coords["longitude"]

    params = {
        "lat": lat,
        "lon": lon,
        "appid": OPENWEATHER_API_KEY,
        "units": "metric"
    }

    import requests
import json
from config import OPENWEATHER_API_KEY, WEATHER_URL
from mock_gps import get_current_location

def get_weather_for_current_location():
    """
    Gets GPS coordinates (mock), calls OpenWeatherMap API, 
    and returns weather data (real or fallback to mock).
    """
    coords = get_current_location()
    lat, lon = coords["latitude"], coords["longitude"]

    params = {
        "lat": lat,
        "lon": lon,
        "appid": OPENWEATHER_API_KEY,
        "units": "metric"
    }

    try:
        response = requests.get(WEATHER_URL, params=params)

        print("RAW WEATHER RESPONSE:", response.text)

        if response.status_code == 200:
            return response.json()
        else:
            # fallback to mock
            with open("app/mock_weather.json") as f:
                return json.load(f)

    except Exception:
        with open("app/mock_weather.json") as f:
            return json.load(f)