# backend/app.py

from flask import Flask
from flask_cors import CORS
from routes import api # Make sure you're importing 'api' from your routes.py file

app = Flask(__name__)

# Setup CORS to allow requests from your React app
CORS(app, resources={r"/api/*": {"origins": "http://localhost:3000"}})

# This is the crucial line. It tells Flask that all routes defined in routes.py
# should start with the '/api' prefix.
app.register_blueprint(api, url_prefix='/api')

if __name__ == '__main__':
    # Make sure you are running on port 5000
    app.run(debug=True, port=5000)