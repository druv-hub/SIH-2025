import os

# Weather API
OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "54cdb47f784b7f9855096c247c345c24")
WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather"

# Default city (fallback)
DEFAULT_CITY = "Chandigarh"

# Mock GPS default location (Chandigarh, Punjab)
DEFAULT_LAT = 30.7333
DEFAULT_LON = 76.7794

# API URLs
WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather"
