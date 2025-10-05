from flask import Blueprint, request, jsonify
import requests
import geopy.geocoders
from datetime import datetime, timedelta

api = Blueprint('api', __name__)

# --- Helper Functions ---
def get_lat_lon(location_name):
    geolocator = geopy.geocoders.Nominatim(user_agent="weather-app-predictor")
    try:
        location = geolocator.geocode(location_name)
        if location:
            return location.latitude, location.longitude
    except Exception:
        return None, None

def get_weather_data(lat, lon, date):
    try:
        url = f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&timezone=auto&start_date={date}&end_date={date}"
        response = requests.get(url)
        response.raise_for_status()
        return response.json()['daily']
    except requests.exceptions.RequestException:
        return None

def calculate_comfort_index(temp_max, wind_speed, precipitation):
    score = 10
    if temp_max > 32: score -= 3
    elif temp_max > 28: score -= 1
    elif temp_max < 10: score -= 2
    elif temp_max < 15: score -= 1
    if wind_speed > 25: score -= 2
    elif wind_speed > 15: score -= 1
    if precipitation > 5: score -= 3
    elif precipitation > 1: score -= 1
    return max(0, min(10, round(score, 1)))

def generate_recommendations(temp_max, wind_speed, precipitation, comfort_index):
    recs = []
    if comfort_index > 8: recs.append({"icon": "🏞️", "title": "Perfect Outdoor Day", "subtitle": "Ideal weather for hiking, picnics, or sports."})
    elif comfort_index < 4: recs.append({"icon": "🏠", "title": "Indoor Activities", "subtitle": "Consider a museum, cafe, or movie today."})
    if temp_max > 29: recs.append({"icon": "💧", "title": "Stay Hydrated", "subtitle": f"It's hot ({temp_max}°C). Drink plenty of water."})
    if wind_speed > 20: recs.append({"icon": "🪁", "title": "Windy Conditions", "subtitle": "Good for flying a kite, but secure loose items."})
    if precipitation > 1: recs.append({"icon": "☔", "title": "Rain Expected", "subtitle": "Don't forget to take an umbrella with you."})
    if not recs: recs.append({"icon": "👍", "title": "Average Day", "subtitle": "Weather is moderate. Plan your day as you wish!"})
    return recs

# --- Prediction Logic ---
def get_historical_prediction(lat, lon, target_date_str):
    target_date = datetime.strptime(target_date_str, '%Y-%m-%d')
    historical_scores = []
    
    for i in range(1, 3):
        past_date = target_date - timedelta(days=365 * i)
        past_date_str = past_date.strftime('%Y-%m-%d')
        
        try:
            url = f"https://archive-api.open-meteo.com/v1/archive?latitude={lat}&longitude={lon}&start_date={past_date_str}&end_date={past_date_str}&daily=temperature_2m_max,precipitation_sum,wind_speed_10m_max&timezone=auto"
            response = requests.get(url)
            weather = response.json().get('daily')
            if weather:
                temp = weather['temperature_2m_max'][0]
                wind = weather['wind_speed_10m_max'][0]
                precip = weather['precipitation_sum'][0]
                historical_scores.append(calculate_comfort_index(temp, wind, precip))
        except Exception as e:
            print(f"Could not fetch historical data for {past_date_str}: {e}")
            
    if not historical_scores:
        return None

    predicted_score = sum(historical_scores) / len(historical_scores)
    return round(predicted_score, 1)

# --- Main API Route ---
@api.route('/comfort-index', methods=['POST'])
def get_comfort_index():
    data = request.get_json()
    location = data.get('location')
    date_str = data.get('date')

    lat, lon = get_lat_lon(location)
    if not lat or not lon:
        return jsonify({"error": "Could not find coordinates"}), 404

    predicted_comfort_index = get_historical_prediction(lat, lon, date_str)

    weather = get_weather_data(lat, lon, date_str)
    if not weather:
        return jsonify({"error": "Could not fetch weather forecast"}), 500

    temp_max = weather['temperature_2m_max'][0]
    wind_speed = weather['wind_speed_10m_max'][0]
    precipitation = weather['precipitation_sum'][0]
    
    comfort_index = calculate_comfort_index(temp_max, wind_speed, precipitation)
    comfort_text = "Moderate"
    if comfort_index > 8: comfort_text = "Very Comfortable"
    elif comfort_index > 6: comfort_text = "Comfortable"
    elif comfort_index < 4: comfort_text = "Uncomfortable"
    
    recommendations = generate_recommendations(temp_max, wind_speed, precipitation, comfort_index)
    
    response_data = {
        "comfort_index": comfort_index,
        "comfort_text": comfort_text,
        "conditions": f"Max {temp_max}°C, Wind {wind_speed} km/h",
        "recommendations": recommendations,
        "predicted_comfort_index": predicted_comfort_index
    }
    return jsonify(response_data)