from flask import Flask, jsonify, send_from_directory
import requests
import os

app = Flask(__name__, static_folder='static', static_url_path='')

# Load data from share_api service
def load_data():
    response = requests.get('http://127.0.0.1:5050/api/data')
    response.raise_for_status()
    return response.json()

@app.route('/')
def index():
    return send_from_directory('static', 'home.html')

@app.route('/san')
def san_page():
    return send_from_directory('static', 'san.html')

@app.route('/switch')
def switch_page():
    return send_from_directory('static', 'switch.html')

@app.route('/api/projects/<category>/<vendor>')
def get_projects(category, vendor):
    """Get projects for a specific category and vendor"""
    try:
        response = requests.get(f'http://127.0.0.1:5050/api/data/{category}/{vendor}')
        response.raise_for_status()
        return jsonify(response.json())
    except requests.exceptions.HTTPError as e:
        return jsonify({'error': str(e)}), 404
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/projects')
def get_all_projects():
    """Get all projects data from share_api service"""
    try:
        response = requests.get('http://127.0.0.1:5050/api/data')
        response.raise_for_status()
        return jsonify(response.json())
    except requests.exceptions.HTTPError as e:
        return jsonify({'error': str(e)}), 404
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
