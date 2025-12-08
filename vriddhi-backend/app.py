import os
import json
import random
import time
from collections import Counter
from flask import Flask, jsonify, request
from flask_cors import CORS
from weather_service import get_weather_for_current_location
from env_service import get_environment_package

app = Flask(__name__)
CORS(app)   # allow all origins for now

# -------- Paths --------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# Try both "Data" and "data" for cross-platform compatibility
if os.path.exists(os.path.join(BASE_DIR, "Data")):
    DATA_DIR = os.path.join(BASE_DIR, "Data")
elif os.path.exists(os.path.join(BASE_DIR, "data")):
    DATA_DIR = os.path.join(BASE_DIR, "data")
else:
    DATA_DIR = os.path.join(BASE_DIR, "Data")  # Default to Data


# -------- Helper: JSON load/save --------
def load_json(filename):
    path = os.path.join(DATA_DIR, filename)
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def write_json(filename, data):
    """Helper to write JSON data back to file in data/ folder."""
    path = os.path.join(DATA_DIR, filename)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)


def success_response(data=None, message="success", status_code=200):
    body = {
        "status": "success",
        "message": message,
        "data": data,
    }
    return jsonify(body), status_code


def error_response(message="error", status_code=400, details=None):
    body = {
        "status": "error",
        "message": message,
    }
    if details is not None:
        body["details"] = details
    return jsonify(body), status_code


# -------- Mock "Database" --------
farms = load_json("farms.json")
equipment = load_json("equipment.json")
experts = load_json("experts.json")
produce = load_json("produce.json")     # produce listings
chats = load_json("chats.json")         # chat messages
notifications = []                      # mock notifications (in-memory only)


# -------- Cost configuration (mock rules) --------
LABOR_CONFIG = {
    "Wheat": {"workers_per_acre": 1.0, "days_per_acre": 2.0, "wage_per_day": 500},
    "Rice": {"workers_per_acre": 1.2, "days_per_acre": 2.5, "wage_per_day": 520},
    "Sugarcane": {"workers_per_acre": 1.5, "days_per_acre": 3.0, "wage_per_day": 550},
    "default": {"workers_per_acre": 1.0, "days_per_acre": 2.0, "wage_per_day": 500},
}

SEEDS_CONFIG = {
    # kg per acre, price per kg
    "Wheat": {"kg_per_acre": 50, "price_per_kg": 40},
    "Rice": {"kg_per_acre": 30, "price_per_kg": 45},
    "Sugarcane": {"kg_per_acre": 25, "price_per_kg": 50},
    "default": {"kg_per_acre": 40, "price_per_kg": 35},
}

# Equipment rental factors
EQUIPMENT_RENTAL_FACTOR = 0.10   # 10% of cost if renting
EQUIPMENT_MAINTENANCE_FACTOR = 0.02  # 2% of cost if already owned

# Animals monthly cost
ANIMAL_CONFIG = {
    "Cow": {"feed_per_month": 3000, "vaccination_per_month": 300},
    "Buffalo": {"feed_per_month": 3500, "vaccination_per_month": 350},
    "Goat": {"feed_per_month": 1500, "vaccination_per_month": 200},
    "Sheep": {"feed_per_month": 1200, "vaccination_per_month": 180},
    "Pig": {"feed_per_month": 2500, "vaccination_per_month": 250},
    "Chicken": {"feed_per_month": 600, "vaccination_per_month": 100},
    "Duck": {"feed_per_month": 800, "vaccination_per_month": 150},
    "Turkey": {"feed_per_month": 1000, "vaccination_per_month": 120},
    "Rabbit": {"feed_per_month": 400, "vaccination_per_month": 80},
    "Fish": {"feed_per_month": 2000, "vaccination_per_month": 200},
    "Bee": {"feed_per_month": 500, "vaccination_per_month": 100},
    "Horse": {"feed_per_month": 4000, "vaccination_per_month": 400},
    "Donkey": {"feed_per_month": 2000, "vaccination_per_month": 200},
    "Camel": {"feed_per_month": 3000, "vaccination_per_month": 300},
}

# Produce platform fee
PLATFORM_FEE_RATE = 0.01  # 1% fee


# -------- Cost functions --------
def calculate_labor(farm_size, crop_type):
    """Return workers, days and total labor cost."""
    cfg = LABOR_CONFIG.get(crop_type, LABOR_CONFIG["default"])

    workers = max(1, int(farm_size * cfg["workers_per_acre"]))
    days = max(1, int(farm_size * cfg["days_per_acre"]))
    cost = workers * days * cfg["wage_per_day"]

    return {
        "workers": workers,
        "days": days,
        "wage_per_day": cfg["wage_per_day"],
        "cost": cost,
    }


def calculate_seeds(crop_type, farm_size):
    """Return quantity of seeds (kg) and cost."""
    cfg = SEEDS_CONFIG.get(crop_type, SEEDS_CONFIG["default"])

    quantity_kg = farm_size * cfg["kg_per_acre"]
    cost = quantity_kg * cfg["price_per_kg"]

    return {
        "quantity_kg": quantity_kg,
        "price_per_kg": cfg["price_per_kg"],
        "cost": cost,
    }


def calculate_equipment_cost(selected_equipment, owned_equipment):
    """Calculate seasonal equipment cost based on selected and already owned ids."""
    equipment_by_id = {item["id"]: item for item in equipment}

    items_result = []
    total_cost = 0

    for eq_id in selected_equipment:
        eq = equipment_by_id.get(eq_id)
        if not eq:
            continue  # Agar galat ID aa gayi to skip

        base_cost = eq["cost"]
        if eq_id in owned_equipment:
            seasonal_cost = base_cost * EQUIPMENT_MAINTENANCE_FACTOR
            mode = "maintenance"
        else:
            seasonal_cost = base_cost * EQUIPMENT_RENTAL_FACTOR
            mode = "rental"

        total_cost += seasonal_cost

        items_result.append({
            "id": eq["id"],
            "name": eq["name"],
            "mode": mode,
            "base_cost": base_cost,
            "seasonal_cost": seasonal_cost,
        })

    return {
        "items": items_result,
        "total_cost": total_cost,
    }


def calculate_animal_costs(animals):
    """Calculate monthly animal cost (feed + vaccination)."""
    items_result = []
    total_feed = 0
    total_vacc = 0

    for animal in animals:
        key = animal.capitalize()   # "cow" -> "Cow"
        cfg = ANIMAL_CONFIG.get(key)
        if not cfg:
            continue

        feed = cfg["feed_per_month"]
        vacc = cfg["vaccination_per_month"]

        total_feed += feed
        total_vacc += vacc

        items_result.append({
            "animal": key,
            "feed_per_month": feed,
            "vaccination_per_month": vacc,
            "total_per_month": feed + vacc,
        })

    total = total_feed + total_vacc

    return {
        "items": items_result,
        "feed_cost": total_feed,
        "vaccination_cost": total_vacc,
        "total": total,
    }


def calculate_all_costs(payload):
    """
    payload example:
    {
        "farm_size": 10,
        "crop_type": "Wheat",
        "selected_equipment": [1, 2, 3],
        "owned_equipment": [1],
        "animals": ["Cow", "Buffalo"]
    }
    """
    farm_size = float(payload.get("farm_size", 0))
    crop_type = payload.get("crop_type", "default")
    selected_equipment = payload.get("selected_equipment", [])
    owned_equipment = payload.get("owned_equipment", [])
    animals = payload.get("animals", [])

    labor = calculate_labor(farm_size, crop_type)
    seeds = calculate_seeds(crop_type, farm_size)
    equipment_costs = calculate_equipment_cost(selected_equipment, owned_equipment)
    animal_costs = calculate_animal_costs(animals)

    total_cost = (
        labor["cost"]
        + seeds["cost"]
        + equipment_costs["total_cost"]
        + animal_costs["total"]
    )

    return {
        "labor": labor,
        "seeds": seeds,
        "equipment": equipment_costs,
        "animals": animal_costs,
        "total_cost": total_cost,
    }

# -------- AI Crop Recommendation Logic --------
def recommend_crop_logic(soil, season, temperature, rainfall, farm_size, location=None):
    """
    AI-based recommendation system using multiple factors:
    - Soil type
    - Season (Kharif/Rabi/Zaid)
    - Temperature
    - Rainfall
    - Farm size
    - Location (for regional preferences)
    
    Returns list of recommended crops with confidence scores and reasons.
    """
    soil = soil.lower().strip() if soil else "loam"
    season = season.lower().strip() if season else "winter"
    temp = float(temperature) if temperature else 25.0
    rain = float(rainfall) if rainfall else 0.0
    size = float(farm_size) if farm_size else 10.0

    # Comprehensive crop database with suitability factors
    crop_database = {
        "Wheat": {
            "soil": ["alluvial", "loam", "clay loam"],
            "seasons": ["winter", "rabi"],
            "temp_range": (15, 25),
            "rainfall_range": (300, 500),
            "size_preference": "medium",
            "description": "Ideal for winter season with moderate temperature and rainfall."
        },
        "Rice": {
            "soil": ["clay", "clay loam", "alluvial"],
            "seasons": ["monsoon", "kharif", "summer"],
            "temp_range": (20, 35),
            "rainfall_range": (1000, 2000),
            "size_preference": "any",
            "description": "Requires high rainfall and warm temperatures, perfect for monsoon season."
        },
        "Maize": {
            "soil": ["loam", "sandy loam", "alluvial"],
            "seasons": ["kharif", "summer", "monsoon"],
            "temp_range": (18, 27),
            "rainfall_range": (500, 1000),
            "size_preference": "medium",
            "description": "Versatile crop suitable for warm seasons with moderate rainfall."
        },
        "Sugarcane": {
            "soil": ["alluvial", "clay loam"],
            "seasons": ["summer", "monsoon"],
            "temp_range": (26, 32),
            "rainfall_range": (750, 1500),
            "size_preference": "large",
            "description": "Best for large farms in warm, humid conditions with good rainfall."
        },
        "Cotton": {
            "soil": ["black soil", "alluvial", "loam"],
            "seasons": ["kharif", "summer"],
            "temp_range": (21, 30),
            "rainfall_range": (500, 1000),
            "size_preference": "medium",
            "description": "Thrives in warm weather with moderate rainfall, ideal for summer."
        },
        "Pulses": {
            "soil": ["sandy loam", "loam", "alluvial"],
            "seasons": ["rabi", "winter", "kharif"],
            "temp_range": (20, 30),
            "rainfall_range": (400, 800),
            "size_preference": "small",
            "description": "Drought-resistant crops suitable for various seasons and soil types."
        },
        "Groundnut": {
            "soil": ["sandy loam", "loam"],
            "seasons": ["kharif", "summer"],
            "temp_range": (25, 35),
            "rainfall_range": (500, 1000),
            "size_preference": "small",
            "description": "Perfect for warm seasons with well-drained soil and moderate rainfall."
        },
        "Bajra": {
            "soil": ["sandy", "sandy loam"],
            "seasons": ["kharif", "monsoon"],
            "temp_range": (27, 35),
            "rainfall_range": (400, 600),
            "size_preference": "any",
            "description": "Drought-tolerant crop ideal for sandy soil in hot, dry conditions."
        },
        "Barley": {
            "soil": ["loam", "sandy loam"],
            "seasons": ["rabi", "winter"],
            "temp_range": (12, 22),
            "rainfall_range": (300, 500),
            "size_preference": "medium",
            "description": "Cold-tolerant crop perfect for winter season with low water requirement."
        },
        "Mustard": {
            "soil": ["loam", "sandy loam", "alluvial"],
            "seasons": ["rabi", "winter"],
            "temp_range": (10, 25),
            "rainfall_range": (300, 600),
            "size_preference": "small",
            "description": "High market value crop suitable for winter with moderate conditions."
        },
        "Vegetables": {
            "soil": ["loam", "sandy loam", "alluvial"],
            "seasons": ["all"],
            "temp_range": (15, 30),
            "rainfall_range": (500, 1000),
            "size_preference": "small",
            "description": "Versatile option for year-round cultivation with good market demand."
        }
    }

    recommendations = []

    # Score each crop based on multiple factors
    for crop_name, crop_data in crop_database.items():
        score = 0.0
        reasons = []

        # Soil compatibility (40% weight)
        if soil in crop_data["soil"]:
            score += 0.4
            reasons.append(f"Compatible with {soil} soil")
        elif any(s in soil for s in crop_data["soil"]) or any(s in crop_data["soil"] for s in soil.split()):
            score += 0.2
            reasons.append(f"Moderately compatible with {soil} soil")

        # Season compatibility (30% weight)
        if season in crop_data["seasons"] or "all" in crop_data["seasons"]:
            score += 0.3
            reasons.append(f"Suitable for {season} season")
        elif any(s in season for s in crop_data["seasons"]):
            score += 0.15
            reasons.append(f"Moderately suitable for {season} season")

        # Temperature compatibility (15% weight)
        temp_min, temp_max = crop_data["temp_range"]
        if temp_min <= temp <= temp_max:
            score += 0.15
            reasons.append(f"Optimal temperature range ({temp}°C)")
        elif temp_min - 5 <= temp <= temp_max + 5:
            score += 0.075
            reasons.append(f"Acceptable temperature ({temp}°C)")

        # Rainfall compatibility (10% weight)
        rain_min, rain_max = crop_data["rainfall_range"]
        if rain_min <= rain <= rain_max:
            score += 0.1
            reasons.append(f"Optimal rainfall ({rain}mm)")
        elif rain_min - 200 <= rain <= rain_max + 200:
            score += 0.05
            reasons.append(f"Acceptable rainfall ({rain}mm)")

        # Farm size preference (5% weight)
        size_pref = crop_data["size_preference"]
        if size_pref == "any":
            score += 0.05
        elif size_pref == "small" and size < 5:
            score += 0.05
        elif size_pref == "medium" and 5 <= size <= 20:
            score += 0.05
        elif size_pref == "large" and size > 20:
            score += 0.05

        # Only include crops with minimum score
        if score >= 0.3:
            confidence = min(score * 100, 95)  # Cap at 95%
            recommendations.append({
                "crop": crop_name,
                "confidence": round(confidence, 1),
                "reason": crop_data["description"] + " " + " | ".join(reasons[:2])
            })

    # Sort by confidence (highest first) and return top 3
    recommendations.sort(key=lambda x: x["confidence"], reverse=True)
    
    if not recommendations:
        # Fallback recommendations
        recommendations = [
            {
                "crop": "Wheat",
                "confidence": 70.0,
                "reason": "General recommendation based on common conditions."
            }
        ]

    return recommendations[:3]  # Return top 3 recommendations

def calculate_dashboard_stats():
    """Aggregate farms list into dashboard stats."""
    total_farms = len(farms)

    if total_farms == 0:
        return {
            "total_farms": 0,
            "total_land_area": 0,
            "average_farm_size": 0,
            "most_common_crop": None
        }

    total_land_area = 0
    crop_counter = Counter()

    for farm in farms:
        size = farm.get("size", 0) or 0
        try:
            size = float(size)
        except (ValueError, TypeError):
            size = 0
        total_land_area += size

        for crop in farm.get("crops", []):
            if isinstance(crop, str):
                crop_counter[crop] += 1

    average_farm_size = total_land_area / total_farms if total_farms > 0 else 0

    most_common_crop = None
    if crop_counter:
        most_common_crop = crop_counter.most_common(1)[0][0]

    return {
        "total_farms": total_farms,
        "total_land_area": total_land_area,
        "average_farm_size": average_farm_size,
        "most_common_crop": most_common_crop
    }


def calculate_produce_profit(crop_type, quantity, market_rate):
    """
    Simple mock profit calculation:
    - revenue = quantity * market_rate
    - platform fee = 1% of revenue
    - profit = revenue - fee
    """
    revenue = quantity * market_rate
    platform_fee = revenue * PLATFORM_FEE_RATE
    profit = revenue - platform_fee

    return {
        "crop_type": crop_type,
        "quantity": quantity,
        "market_rate": market_rate,
        "revenue": revenue,
        "platform_fee": platform_fee,
        "estimated_profit": profit
    }


def add_expert_availability(expert):
    """
    Expert object me random availability status add karta hai.
    status: "online" ya "offline"
    """
    status = random.choice(["online", "offline"])
    expert_with_status = dict(expert)
    expert_with_status["status"] = status
    return expert_with_status


# -------- Helper: Next IDs + find index --------
def get_next_farm_id():
    if not farms:
        return 1
    return max(farm["id"] for farm in farms) + 1


def find_farm_index(farm_id):
    """Return index of farm with given id in farms list, or -1 if not found."""
    for idx, farm in enumerate(farms):
        if farm.get("id") == farm_id:
            return idx
    return -1


def get_next_produce_id():
    """Return next ID for produce listings."""
    if not produce:
        return 1
    return max(item["id"] for item in produce) + 1


def get_next_chat_message_id():
    """Return next ID for chat messages."""
    if not chats:
        return 1
    return max(msg["id"] for msg in chats) + 1


def get_next_notification_id():
    """Simple incremental notification id (in-memory)."""
    if not notifications:
        return 1
    return max(n["id"] for n in notifications) + 1


# -------- Global error handlers --------
@app.errorhandler(404)
def handle_404(e):
    return error_response("Endpoint not found", 404)


@app.errorhandler(500)
def handle_500(e):
    return error_response("Internal server error", 500)


# -------- Routes --------

@app.route("/", methods=["GET"])
def root():
    return jsonify({"message": "Welcome to the Vriddhi Backend API!"})


@app.route("/api/weather", methods=["GET"])
def weather_api():
    try:
        data = get_weather_for_current_location()

        # Normalize the output for frontend
        result = {
            "temperature": data.get("main", {}).get("temp"),
            "feels_like": data.get("main", {}).get("feels_like"),
            "humidity": data.get("main", {}).get("humidity"),
            "condition": data.get("weather", [{}])[0].get("description"),
            "city": data.get("name", "Unknown")
        }

        return success_response(
            data=result,
            message="Weather fetched successfully",
            status_code=200
        )

    except Exception as e:
        app.logger.exception("Error fetching weather:", e)
        return error_response("Unable to fetch weather", 500)

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "message": "Backend running ✅"})


@app.route("/api/env", methods=["GET"])
def api_env():
    """
    Returns unified environment package:
    - Weather
    - Season
    - Soil type
    """
    try:
        data = get_environment_package()
        return success_response(
            data=data,
            message="Environment data fetched successfully"
        )
    except Exception as e:
        app.logger.exception("Error in /api/env")
        return error_response("Failed to fetch environment data", 500)


@app.route("/api/recommend-crop", methods=["POST"])
def recommend_crop():
    """
    AI-based crop recommendation endpoint.
    Accepts: soil, season, temperature, rainfall, farm_size, location (optional)
    Returns: List of top 3 recommended crops with confidence scores and reasons.
    """
    try:
        data = request.get_json()
        
        if not data:
            return error_response("Request body must be JSON", 400)

        # Get environment data if not provided
        if not all(key in data for key in ["soil", "season", "temperature", "rainfall"]):
            env_data = get_environment_package()
            weather = env_data.get("weather", {})
            main = weather.get("main", {})
            rain = weather.get("rain", {})
            
            # Use provided values or fallback to environment data
            soil = data.get("soil") or env_data.get("soil", "Loam")
            season = data.get("season") or env_data.get("season", "Winter")
            temperature = data.get("temperature") or main.get("temp", 25.0)
            rainfall = data.get("rainfall") or rain.get("1h", 0.0) or 0.0
        else:
            soil = data.get("soil", "Loam")
            season = data.get("season", "Winter")
            temperature = data.get("temperature", 25.0)
            rainfall = data.get("rainfall", 0.0)

        farm_size = data.get("farm_size", 10.0)
        location = data.get("location")

        # Get recommendations using AI logic
        recommendations = recommend_crop_logic(
            soil=soil,
            season=season,
            temperature=temperature,
            rainfall=rainfall,
            farm_size=farm_size,
            location=location
        )

        return success_response(
            data={
                "recommendations": recommendations,
                "factors_used": {
                    "soil": soil,
                    "season": season,
                    "temperature": temperature,
                    "rainfall": rainfall,
                    "farm_size": farm_size
                }
            },
            message="Crop recommendations generated successfully"
        )

    except Exception as e:
        app.logger.exception("Error in /api/recommend-crop")
        return error_response("Failed to generate crop recommendations", 500)


# GET /api/farms - return all farms
@app.route("/api/farms", methods=["GET"])
def get_farms():
    try:
        return success_response(
            data=farms,
            message="Farms fetched successfully"
        )
    except Exception:
        app.logger.exception("Error in get_farms")
        return error_response("Internal server error while fetching farms", 500)


# POST /api/farms - create new farm
@app.route("/api/farms", methods=["POST"])
def create_farm():
    try:
        data = request.get_json()

        if not data:
            return error_response("Request body must be JSON", 400)

        required_fields = ["name", "location", "soil", "size",
                           "crops", "equipment", "animals", "costs"]
        missing = [field for field in required_fields if field not in data]

        if missing:
            return error_response(
                "Missing required fields",
                400,
                details=missing
            )

        errors = []

        # size: positive number
        try:
            size = float(data["size"])
            if size <= 0:
                errors.append("size must be positive")
        except (ValueError, TypeError):
            errors.append("size must be a number")

        # crops: list of strings
        if not isinstance(data["crops"], list) or not all(isinstance(c, str) for c in data["crops"]):
            errors.append("crops must be a list of strings")

        # equipment: list of integers (ids)
        if not isinstance(data["equipment"], list) or not all(isinstance(e, int) for e in data["equipment"]):
            errors.append("equipment must be a list of integer IDs")

        # animals: object with counts { "Cow": 2, "Goat": 5 }
        if not isinstance(data["animals"], dict):
            errors.append("animals must be an object mapping animal -> count")
        else:
            for animal, count in data["animals"].items():
                if not isinstance(animal, str):
                    errors.append(f"Animal name '{animal}' must be a string")
                try:
                    c = int(count)
                    if c < 0:
                        errors.append(f"Count for '{animal}' must be >= 0")
                except:
                    errors.append(f"Count for '{animal}' must be a number")

        # costs: dict with positive numbers
        if not isinstance(data["costs"], dict):
            errors.append("costs must be an object with numeric fields")
        else:
            for key, value in data["costs"].items():
                try:
                    val = float(value)
                    if val < 0:
                        errors.append(f"costs.{key} must be >= 0")
                except (ValueError, TypeError):
                    errors.append(f"costs.{key} must be a number")

        if errors:
            return error_response("Validation failed", 400, details=errors)

        new_id = get_next_farm_id()

        new_farm = {
            "id": new_id,
            "name": data["name"],
            "location": data["location"],
            "soil": data["soil"],
            "size": size,
            "crops": data["crops"],
            "equipment": data["equipment"],
            "animals": data["animals"],
            "costs": data["costs"]
        }

        farms.append(new_farm)
        write_json("farms.json", farms)

        return success_response(
            data={"farm_id": new_id, "farm": new_farm},
            message="Farm created successfully",
            status_code=201
        )

    except Exception:
        app.logger.exception("Error in create_farm")
        return error_response("Internal server error while creating farm", 500)


# GET /api/farms/:id - get single farm
@app.route("/api/farms/<int:farm_id>", methods=["GET"])
def get_farm_by_id(farm_id):
    try:
        for farm in farms:
            if farm["id"] == farm_id:
                return success_response(
                    data=farm,
                    message="Farm fetched successfully"
                )
        return error_response("Farm not found", 404)

    except Exception:
        app.logger.exception("Error in get_farm_by_id")
        return error_response("Internal server error while fetching farm", 500)


# PUT /api/farms/:id - update farm
@app.route("/api/farms/<int:farm_id>", methods=["PUT"])
def update_farm(farm_id):
    try:
        data = request.get_json()

        if not data:
            return error_response("Request body must be JSON", 400)

        idx = find_farm_index(farm_id)
        if idx == -1:
            return error_response("Farm not found", 404)

        required_fields = ["name", "location", "soil", "size",
                           "crops", "equipment", "animals", "costs"]
        missing = [field for field in required_fields if field not in data]

        if missing:
            return error_response(
                "Missing required fields",
                400,
                details=missing
            )

        errors = []

        # size: positive number
        try:
            size = float(data["size"])
            if size <= 0:
                errors.append("size must be positive")
        except (ValueError, TypeError):
            errors.append("size must be a number")

        # crops: list of strings
        if not isinstance(data["crops"], list) or not all(isinstance(c, str) for c in data["crops"]):
            errors.append("crops must be a list of strings")

        # equipment: list of integers
        if not isinstance(data["equipment"], list) or not all(isinstance(e, int) for e in data["equipment"]):
            errors.append("equipment must be a list of integer IDs")

        # animals: list of strings
        # animals: object with counts
        if not isinstance(data["animals"], dict):
            errors.append("animals must be an object mapping animal -> count")
        else:
            for animal, count in data["animals"].items():
                if not isinstance(animal, str):
                    errors.append(f"Animal name '{animal}' must be a string")
                try:
                    c = int(count)
                    if c < 0:
                        errors.append(f"Count for '{animal}' must be >= 0")
                except:
                    errors.append(f"Count for '{animal}' must be a number")


        # costs: dict numeric
        if not isinstance(data["costs"], dict):
            errors.append("costs must be an object with numeric fields")
        else:
            for key, value in data["costs"].items():
                try:
                    val = float(value)
                    if val < 0:
                        errors.append(f"costs.{key} must be >= 0")
                except (ValueError, TypeError):
                    errors.append(f"costs.{key} must be a number")

        if errors:
            return error_response("Validation failed", 400, details=errors)

        updated_farm = {
            "id": farm_id,
            "name": data["name"],
            "location": data["location"],
            "soil": data["soil"],
            "size": size,
            "crops": data["crops"],
            "equipment": data["equipment"],
            "animals": data["animals"],
            "costs": data["costs"],
        }

        farms[idx] = updated_farm
        write_json("farms.json", farms)

        return success_response(
            data=updated_farm,
            message="Farm updated successfully",
            status_code=200
        )

    except Exception:
        app.logger.exception("Error in update_farm")
        return error_response("Internal server error while updating farm", 500)


# DELETE /api/farms/:id - delete farm
@app.route("/api/farms/<int:farm_id>", methods=["DELETE"])
def delete_farm(farm_id):
    try:
        idx = find_farm_index(farm_id)
        if idx == -1:
            return error_response("Farm not found", 404)

        deleted_farm = farms.pop(idx)
        write_json("farms.json", farms)

        return success_response(
            data={"deleted_id": farm_id, "deleted_farm": deleted_farm},
            message="Farm deleted successfully",
            status_code=200
        )

    except Exception:
        app.logger.exception("Error in delete_farm")
        return error_response("Internal server error while deleting farm", 500)


# POST /api/farms/:id/produce - list produce for sale
@app.route("/api/farms/<int:farm_id>/produce", methods=["POST"])
def create_produce_listing(farm_id):
    try:
        # Check farm exists
        idx = find_farm_index(farm_id)
        if idx == -1:
            return error_response("Farm not found", 404)

        data = request.get_json()
        if not data:
            return error_response("Request body must be JSON", 400)

        required_fields = ["crop_type", "quantity", "market_rate"]
        missing = [f for f in required_fields if f not in data]
        if missing:
            return error_response("Missing required fields", 400, details=missing)

        errors = []

        crop_type = data.get("crop_type")
        unit = data.get("unit", "quintal")

        # quantity
        try:
            quantity = float(data.get("quantity"))
            if quantity <= 0:
                errors.append("quantity must be positive")
        except (ValueError, TypeError):
            errors.append("quantity must be a number")

        # market_rate
        try:
            market_rate = float(data.get("market_rate"))
            if market_rate <= 0:
                errors.append("market_rate must be positive")
        except (ValueError, TypeError):
            errors.append("market_rate must be a number")

        if not isinstance(crop_type, str) or not crop_type.strip():
            errors.append("crop_type must be a non-empty string")

        if errors:
            return error_response("Validation failed", 400, details=errors)

        profit_info = calculate_produce_profit(
            crop_type=crop_type,
            quantity=quantity,
            market_rate=market_rate
        )

        new_id = get_next_produce_id()
        new_listing = {
            "id": new_id,
            "farm_id": farm_id,
            "crop_type": crop_type,
            "quantity": quantity,
            "unit": unit,
            "market_rate": market_rate,
            "revenue": profit_info["revenue"],
            "platform_fee": profit_info["platform_fee"],
            "estimated_profit": profit_info["estimated_profit"]
        }

        produce.append(new_listing)
        write_json("produce.json", produce)

        return success_response(
            data=new_listing,
            message="Produce listed successfully",
            status_code=201
        )

    except Exception:
        app.logger.exception("Error in create_produce_listing")
        return error_response("Internal server error while creating produce listing", 500)


# GET /api/farms/:id/produce - listed produce for a farm
@app.route("/api/farms/<int:farm_id>/produce", methods=["GET"])
def get_produce_for_farm(farm_id):
    try:
        idx = find_farm_index(farm_id)
        if idx == -1:
            return error_response("Farm not found", 404)

        farm_produce = [item for item in produce if item.get("farm_id") == farm_id]

        return success_response(
            data=farm_produce,
            message="Produce listings fetched successfully",
            status_code=200
        )

    except Exception:
        app.logger.exception("Error in get_produce_for_farm")
        return error_response("Internal server error while fetching produce listings", 500)


# GET /api/equipment - return equipment catalog
@app.route("/api/equipment", methods=["GET"])
def get_equipment():
    try:
        return success_response(
            data=equipment,
            message="Equipment fetched successfully"
        )
    except Exception:
        app.logger.exception("Error in get_equipment")
        return error_response("Internal server error while fetching equipment", 500)


# GET /api/experts - all experts (optional category filter, with availability)
@app.route("/api/experts", methods=["GET"])
def get_experts():
    try:
        category = request.args.get("category")  # e.g. ?category=crop

        filtered_experts = experts

        if category:
            cat_lower = category.strip().lower()
            filtered_experts = [
                e for e in experts
                if cat_lower in e.get("category", "").lower()
            ]

        experts_with_status = [
            add_expert_availability(e) for e in filtered_experts
        ]

        return success_response(
            data=experts_with_status,
            message="Experts fetched successfully",
            status_code=200
        )

    except Exception:
        app.logger.exception("Error in get_experts")
        return error_response("Internal server error while fetching experts", 500)


# GET /api/experts/:id - single expert
@app.route("/api/experts/<int:expert_id>", methods=["GET"])
def get_expert_by_id(expert_id):
    try:
        for expert in experts:
            if expert.get("id") == expert_id:
                expert_with_status = add_expert_availability(expert)
                return success_response(
                    data=expert_with_status,
                    message="Expert fetched successfully",
                    status_code=200
                )

        return error_response("Expert not found", 404)

    except Exception:
        app.logger.exception("Error in get_expert_by_id")
        return error_response("Internal server error while fetching expert", 500)


# POST /api/experts/:id/chat - initialize mock chat session
@app.route("/api/experts/<int:expert_id>", methods=["POST"])
def init_expert_chat(expert_id):
    try:
        selected_expert = None
        for expert in experts:
            if expert.get("id") == expert_id:
                selected_expert = expert
                break

        if not selected_expert:
            return error_response("Expert not found", 404)

        data = request.get_json(silent=True) or {}
        user_name = data.get("user_name", "Farmer")
        problem_summary = data.get("problem_summary", "")

        chat_id = f"chat_{expert_id}_{int(time.time())}"

        expert_with_status = add_expert_availability(selected_expert)

        response_data = {
            "chat_id": chat_id,
            "expert": expert_with_status,
            "user_name": user_name,
            "problem_summary": problem_summary,
            "welcome_message": (
                f"Hi {user_name}, you are now connected to {expert_with_status['name']}. "
                "Please share more details about your farm and issue."
            )
        }

        return success_response(
            data=response_data,
            message="Chat session initialized",
            status_code=201
        )

    except Exception:
        app.logger.exception("Error in init_expert_chat")
        return error_response("Internal server error while initializing chat", 500)


# POST /api/chat/expert/:expertId/message - send message + mock auto-response
@app.route("/api/chat/expert/<int:expert_id>/message", methods=["POST"])
def send_chat_message(expert_id):
    try:
        # 1) Check expert exists
        selected_expert = None
        for expert in experts:
            if expert.get("id") == expert_id:
                selected_expert = expert
                break

        if not selected_expert:
            return error_response("Expert not found", 404)

        # 2) Read body
        data = request.get_json()
        if not data:
            return error_response("Request body must be JSON", 400)

        raw_message = data.get("message", "")
        user_name = data.get("user_name", "Farmer")

        if not isinstance(raw_message, str) or not raw_message.strip():
            return error_response("message must be a non-empty string", 400)

        msg_text = raw_message.strip()

        # 3) Create user message
        now_ts = int(time.time())
        user_msg_id = get_next_chat_message_id()

        user_message = {
            "id": user_msg_id,
            "expert_id": expert_id,
            "sender": "user",
            "user_name": user_name,
            "message": msg_text,
            "timestamp": now_ts
        }

        chats.append(user_message)

        # 4) Mock expert auto-response (timestamp + 3 seconds)
        expert_msg_id = get_next_chat_message_id()
        auto_reply_text = (
            f"Thanks {user_name}, I’ve received your message. "
            "Based on your issue, please share clear photos of the affected crops "
            "and recent fertilizer or pesticide usage. This will help me guide you better. "
            "(Auto-response for demo)"
        )

        expert_message = {
            "id": expert_msg_id,
            "expert_id": expert_id,
            "sender": "expert",
            "expert_name": selected_expert.get("name"),
            "message": auto_reply_text,
            "timestamp": now_ts + 3  # 3 second later feel
        }

        chats.append(expert_message)

        # 5) Save to chats.json
        write_json("chats.json", chats)

        # 6) Mock notifications
        notif_user_id = get_next_notification_id()
        notifications.append({
            "id": notif_user_id,
            "type": "chat",
            "expert_id": expert_id,
            "title": "Your message was sent",
            "created_at": now_ts,
            "read": False
        })

        notif_reply_id = get_next_notification_id()
        notifications.append({
            "id": notif_reply_id,
            "type": "chat_reply",
            "expert_id": expert_id,
            "title": f"New reply from {selected_expert.get('name')}",
            "created_at": now_ts + 3,
            "read": False
        })

        # 7) Response
        return success_response(
            data={
                "user_message": user_message,
                "expert_message": expert_message
            },
            message="Message sent and expert auto-response created (mock)",
            status_code=201
        )

    except Exception:
        app.logger.exception("Error in send_chat_message")
        return error_response("Internal server error while sending chat message", 500)


# GET /api/chat/expert/:expertId/messages - get chat history with expert
@app.route("/api/chat/expert/<int:expert_id>/messages", methods=["GET"])
def get_chat_messages(expert_id):
    try:
        # 1) Check expert exists
        exists = any(e.get("id") == expert_id for e in experts)
        if not exists:
            return error_response("Expert not found", 404)

        # 2) Filter messages by expert_id
        expert_messages = [
            msg for msg in chats
            if msg.get("expert_id") == expert_id
        ]

        # 3) Sort by timestamp (oldest first)
        expert_messages.sort(key=lambda m: m.get("timestamp", 0))

        return success_response(
            data=expert_messages,
            message="Chat messages fetched successfully",
            status_code=200
        )

    except Exception:
        app.logger.exception("Error in get_chat_messages")
        return error_response("Internal server error while fetching chat messages", 500)


# GET /api/notifications - mock notification list
@app.route("/api/notifications", methods=["GET"])
def get_notifications():
    try:
        unread_only = request.args.get("unread")
        result = notifications

        if unread_only and unread_only.lower() == "true":
            result = [n for n in notifications if not n.get("read")]

        return success_response(
            data=result,
            message="Notifications fetched successfully",
            status_code=200
        )
    except Exception:
        app.logger.exception("Error in get_notifications")
        return error_response("Internal server error while fetching notifications", 500)


# POST /api/notifications/mark-all-read - mark all as read (mock)
@app.route("/api/notifications/mark-all-read", methods=["POST"])
def mark_all_notifications_read():
    try:
        for n in notifications:
            n["read"] = True

        return success_response(
            data={"count": len(notifications)},
            message="All notifications marked as read",
            status_code=200
        )
    except Exception:
        app.logger.exception("Error in mark_all_notifications_read")
        return error_response("Internal server error while marking notifications", 500)


# GET /api/dashboard-stats - aggregated stats
@app.route("/api/dashboard-stats", methods=["GET"])
def dashboard_stats():
    try:
        stats = calculate_dashboard_stats()
        return success_response(
            data=stats,
            message="Dashboard stats fetched successfully",
            status_code=200
        )
    except Exception:
        app.logger.exception("Error in dashboard_stats")
        return error_response("Internal server error while fetching dashboard stats", 500)


# POST /api/calculate-costs
@app.route("/api/calculate-costs", methods=["POST"])
def calculate_costs():
    try:
        data = request.get_json()

        if not data:
            return error_response("Request body must be JSON", 400)

        required_fields = ["farm_size", "crop_type", "selected_equipment", "owned_equipment", "animals"]
        missing = [f for f in required_fields if f not in data]

        if missing:
            return error_response("Missing required fields", 400, details=missing)

        result = calculate_all_costs(data)
        return success_response(
            data=result,
            message="Costs calculated successfully",
            status_code=200
        )

    except Exception:
        app.logger.exception("Error in calculate_costs")
        return error_response("Internal server error while calculating costs", 500)


if __name__ == "__main__":
    # For local development:
    app.run(debug=True, port=5000)
