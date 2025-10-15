# Projects Table Web Application

A Flask-based web application for managing and visualizing project inventory data with a beautiful, responsive interface.

## Features

- 📊 **Dynamic Data Tables**: Display project data with sorting, pagination, and search
- 🔄 **Multiple Categories**: Support for SAN and SWITCH categories
- 🏷️ **Vendor Tabs**: Switch between EMC, Vendor 2, and Vendor 3 data
- 📈 **Progress Bars**: Visual representation of SUBS, ALOCA, and PERCENT metrics
- 🔍 **Search Functionality**: Filter data in real-time
- 📄 **Export to CSV**: Download data in Excel-compatible format
- 📱 **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla - No external libraries)
- **Data Storage**: JSON file

## Project Structure

```
spoc/
├── app.py                 # Flask application
├── data.json             # Project data storage
├── static/
│   ├── home.html         # Home page
│   ├── san.html          # SAN category page
│   ├── switch.html       # SWITCH category page
│   ├── styles.css        # Styling
│   └── script.js         # Frontend logic
└── README.md
```

## Installation

1. Ensure Python 3.x is installed on your system

2. Install Flask:
```bash
pip install flask
```

3. Navigate to the project directory:
```bash
cd d:\spoc
```

## Running the Application

1. Start the Flask server:
```bash
python app.py
```

2. Open your browser and navigate to:
```
http://127.0.0.1:5000
```

3. The application will be running on port 5000

## Usage

### Navigation
- Click on the **Logo** to return to the home page
- Click on **SAN** in the sidebar to view Storage Area Network data
- Click on **SWITCH** in the sidebar to view network switch data

### Viewing Data
- Use the **EMC**, **Vendor 2**, and **Vendor 3** tabs to switch between vendors
- The table displays 10 items per page with pagination controls
- Progress bars show visual representation of metrics

### Search
- Type in the search box to filter data across all columns
- Search is case-insensitive and works in real-time

### Export
- Click the **Excel** button to download current data as CSV
- The file will be named with the category, vendor, and date

## API Endpoints

- `GET /` - Home page
- `GET /san` - SAN category page
- `GET /switch` - SWITCH category page
- `GET /api/projects/<category>/<vendor>` - Get projects for a specific category and vendor
- `GET /api/projects` - Get all projects data

## Data Structure

The `data.json` file contains data organized by category and vendor:

```json
{
  "san": {
    "emc": [...],
    "vendor2": [...],
    "vendor3": [...]
  },
  "switch": {
    "emc": [...],
    "vendor2": [...],
    "vendor3": [...]
  }
}
```

Each project entry contains:
- `sl_no`: Serial number
- `inventory`: Inventory name
- `capacity`: Storage/port capacity
- `vmax`: Version/model
- `cn`: CN identifier
- `subs`: Subscription percentage
- `aloca`: Allocation percentage
- `percent`: Percent utilization

## Customization

### Adding New Data
Edit `data.json` to add new categories, vendors, or entries. The application will automatically load the new data.

### Styling
Modify `static/styles.css` to customize colors, fonts, and layout.

### Adding New Categories
1. Add data to `data.json` under a new category key
2. Create a new HTML page in `static/` (e.g., `newcategory.html`)
3. Add a route in `app.py`
4. Update the sidebar navigation links

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Development

The application runs in debug mode by default, which means:
- Auto-reload on file changes
- Detailed error messages
- Debug toolbar available

For production deployment, set `debug=False` in `app.py` and use a production WSGI server like Gunicorn.

## License

© 2025, made with by for a better web.
