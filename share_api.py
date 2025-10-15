from flask import Flask, jsonify
import json

app = Flask(__name__)

# Load data from local JSON file
def load_data():
    with open('data.json', 'r') as f:
        return json.load(f)

@app.route('/api/data', methods=['GET'])
def get_all_data():
    """Return all project data from data.json"""
    try:
        data = load_data()
        return jsonify(data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/data/<category>/<vendor>', methods=['GET'])
def get_category_vendor_data(category, vendor):
    """Return data for a specific category and vendor"""
    try:
        data = load_data()
        if category in data and vendor in data[category]:
            return jsonify(data[category][vendor])
        else:
            return jsonify({'error': 'Data not found'}), 404
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5050)
