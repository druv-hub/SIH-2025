from datetime import datetime

def get_current_season():
    """
    Returns the current season in India based on month
    """
    month = datetime.now().month
    if month in [3, 4, 5]:
        return "Summer"
    elif month in [6, 7, 8, 9]:
        return "Monsoon"
    elif month in [10, 11]:
        return "Autumn"
    else:  # Dec, Jan, Feb
        return "Winter"

def get_soil_type(lat, lon):
    """
    Returns mock soil type based on coordinates.
    Currently returns a static value for Chandigarh, Punjab.
    """
    # You can expand logic later for multiple locations
    # Chandigarh region coordinates (approximately)
    if 30.70 <= lat <= 30.80 and 76.70 <= lon <= 76.85:
        return "Sandy Loam"
    return "Loamy"
