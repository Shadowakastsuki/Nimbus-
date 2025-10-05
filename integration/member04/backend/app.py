import os
import requests
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from datetime import datetime

# --- SETUP ---
load_dotenv()
app = Flask(__name__)
CORS(app)

# --- CONFIGURATION ---
NASA_API_KEY = os.getenv('NASA_API_KEY')
if not NASA_API_KEY:
    raise ValueError("CRITICAL ERROR: No NASA_API_KEY found in .env file.")

# --- HELPER FUNCTIONS ---
def fetch_nasa_data(lat, lon, start_date_str, end_date_str):
    try:
        start_date_obj = datetime.strptime(start_date_str, '%Y-%m-%d')
        end_date_obj = datetime.strptime(end_date_str, '%Y-%m-%d')
    except ValueError:
        raise ValueError("Invalid date format.")

    end_year = datetime.now().year - 1
    start_year = end_year - 9
    historical_start_str = f"{start_year}0101"
    historical_end_str = f"{end_year}1231"
    
    parameters = 'T2M_MAX,PRECTOTCORR'
    api_url = (f"https://power.larc.nasa.gov/api/temporal/daily/point?parameters={parameters}&community=AG&longitude={lon}&latitude={lat}&start={historical_start_str}&end={historical_end_str}&format=JSON&api_key={NASA_API_KEY}")
    
    print(f"--- Calling NASA API ---")
    response = requests.get(api_url)
    response.raise_for_status()
    print("--- NASA API Call Successful ---")
    raw_data = response.json()
    
    all_data = parse_nasa_data(raw_data)
    
    start_mmdd = (start_date_obj.month, start_date_obj.day)
    end_mmdd = (end_date_obj.month, end_date_obj.day)
    
    filtered_data = [day for day in all_data if start_mmdd <= (day['date'].month, day['date'].day) <= end_mmdd]
    print(f"Found {len(filtered_data)} relevant data points.")
    return filtered_data

def parse_nasa_data(raw_data):
    if 'properties' not in raw_data or 'parameter' not in raw_data['properties']: return []
    temps, rains = raw_data['properties']['parameter']['T2M_MAX'], raw_data['properties']['parameter']['PRECTOTCORR']
    return [{'date': datetime.strptime(d, '%Y%m%d'), 'max_temp': t, 'rain': rains[d]} for d, t in temps.items() if t > -99 and rains.get(d, -999) > -99]

# --- API ENDPOINTS ---
@app.route('/best-day-finder')
def best_day_finder():
    try:
        filtered_data = fetch_nasa_data(request.args.get('lat'), request.args.get('lon'), request.args.get('start_date'), request.args.get('end_date'))
        day_scores = {}
        for day in filtered_data:
            score = 0
            if 24 <= day['max_temp'] <= 30: score += 2
            if day['rain'] < 1.0: score += 3
            if day['rain'] == 0: score += 1
            key = day['date'].strftime('%m-%d')
            if key not in day_scores: day_scores[key] = {'total_score': 0, 'count': 0}
            day_scores[key]['total_score'] += score
            day_scores[key]['count'] += 1
        if not day_scores: return jsonify({'best_day_formatted': 'No Data', 'alternate_day_formatted': 'N/A'})
        avg_scores = sorted([{'day': k, 'avg': d['total_score'] / d['count']} for k, d in day_scores.items()], key=lambda x: x['avg'], reverse=True)
        best = datetime.strptime(avg_scores[0]['day'], '%m-%d')
        alt = datetime.strptime(avg_scores[1]['day'], '%m-%d') if len(avg_scores) > 1 else None
        return jsonify({'best_day_formatted': best.strftime('%B %d'), 'alternate_day_formatted': alt.strftime('%B %d') if alt else 'N/A'})
    except Exception as e:
        print(f"!!! Error in /best-day-finder: {e}")
        return jsonify({"error": "Internal server error"}), 500

@app.route('/weather-trends')
def weather_trends():
    try:
        filtered_data = fetch_nasa_data(request.args.get('lat'), request.args.get('lon'), request.args.get('start_date'), request.args.get('end_date'))
        daily_totals = {}
        for day in filtered_data:
            key = day['date'].strftime('%m-%d')
            if key not in daily_totals: daily_totals[key] = {'total_temp': 0, 'count': 0}
            daily_totals[key]['total_temp'] += day['max_temp']
            daily_totals[key]['count'] += 1
        if not daily_totals: return jsonify({'labels': [], 'data': []})
        sorted_days = sorted(daily_totals.items(), key=lambda i: datetime.strptime(i[0], '%m-%d'))
        return jsonify({
            'labels': [datetime.strptime(d[0], '%m-%d').strftime('%b %d') for d in sorted_days],
            'data': [round(d[1]['total_temp'] / d[1]['count'], 1) if d[1]['count'] > 0 else 0 for d in sorted_days]
        })
    except Exception as e:
        print(f"!!! Error in /weather-trends: {e}")
        return jsonify({"error": "Internal server error"}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5001)