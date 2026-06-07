# Route Builder — Truck Driver MVP

A static, offline-capable web app for truck drivers to plan multi-stop delivery routes, calculate distance and fuel consumption, and track daily completed routes. All data is stored in the browser's LocalStorage — no backend, no login, no GPS.

## Features

- **Saved Places (Bookmarks)** — Store frequently visited bases, shops, suppliers, and fuel stations
- **Route Builder** — Add places in order, drag to reorder stops
- **Map Visualization** — Interactive map with route polyline and distance/fuel calculations
- **Route Templates** — Save and reload common routes
- **Daily Report** — Mark routes as completed and view/export daily totals
- **Offline Support** — Works offline after the first page load (routing requires network)

## Technology

- [Leaflet.js](https://leafletjs.com/) — Interactive map
- [GraphHopper Routing API](https://www.graphhopper.com/) — Truck route distance calculation
- [TailwindCSS](https://tailwindcss.com/) — Mobile-first styling (CDN)
- [SortableJS](https://sortablejs.github.io/Sortable/) — Drag-and-drop route reordering
- Vanilla JavaScript — No build step, no frameworks

## Getting a Free GraphHopper API Key

1. Go to [https://www.graphhopper.com/](https://www.graphhopper.com/)
2. Click **Sign Up** and create a free account
3. After logging in, open your [Dashboard](https://graphhopper.com/dashboard/#/api-keys)
4. Copy your **API Key** from the dashboard
5. Open `app.js` in a text editor
6. Find this line near the top:

   ```javascript
   const GRAPHHOPPER_KEY = 'YOUR_KEY_HERE';
   ```

7. Replace `YOUR_KEY_HERE` with your actual API key:

   ```javascript
   const GRAPHHOPPER_KEY = 'abc123your-real-key-here';
   ```

8. Save the file

The free tier includes 500 routing requests per day, which is sufficient for daily truck route planning.

> **Important:** The free GraphHopper plan supports **`car`**, **`bike`**, and **`foot`** routing profiles only. The app defaults to **`car`**, which follows actual roads (not straight lines). **`truck`** and **`small_truck`** profiles require a paid GraphHopper subscription — if you select them without a paid plan, the app automatically retries with `car`.

> **Note:** If no API key is set, the app falls back to straight-line (Haversine) distance estimates with a warning.

## How to Run Locally

No server or build step required:

1. Download all four project files into the same folder:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `README.md`
2. Replace the GraphHopper key in `app.js` (see above)
3. Double-click `index.html` or open it in any modern browser (Chrome, Firefox, Edge, Safari)

For best results when testing map tiles and the routing API, serve the folder over HTTP (optional):

```bash
# Python 3
python -m http.server 8080

# Node.js (if npx is available)
npx serve .
```

Then open `http://localhost:8080` in your browser.

## How to Deploy to GitHub Pages

1. Create a new GitHub repository
2. Upload all project files to the repository root
3. Go to **Settings → Pages**
4. Under **Source**, select `Deploy from a branch`
5. Choose the `main` branch and `/ (root)` folder
6. Click **Save**
7. Your app will be available at `https://yourusername.github.io/your-repo-name/`

Remember to add your GraphHopper API key to `app.js` before deploying.

## Usage Guide

### Build Route Tab

1. **Add places** — Click "+ New Place" or click on the map to add coordinates
2. **Build a route** — Click the "+" button on saved places to add them to the current route
3. **Reorder** — Drag route points using the grip handle
4. **Calculate** — Click "Calculate & Draw Route" (requires at least 2 points)
5. **Save template** — Save the current route for reuse later
6. **Complete** — Mark the calculated route as done for today's report

### Daily Report Tab

- View all routes completed today with distance, fuel, and time
- See daily totals at the bottom
- Click "Export to Text" to copy the report to your clipboard

### Settings

- Click the gear icon to adjust fuel consumption (default: 25 L/100km for trucks)
- The setting is saved automatically and affects all fuel calculations

## Data Storage

All data is stored in browser LocalStorage under the key `routeBuilderData`:

| Data | Description |
|------|-------------|
| `bookmarks` | Saved places with name, type, lat/lng |
| `templates` | Named route templates referencing bookmark IDs |
| `completedRoutes` | Routes marked complete with date, distance, fuel |
| `settings` | Fuel consumption rate (L/100km) |
| `currentRoute` | In-progress route (persists across refresh) |

**No login required.** Data stays on your device and is not shared. Clearing browser data will erase saved routes and places.

## Default Demo Data

On first load, three sample places near Ufa are pre-loaded:

- My Base
- Supermarket Central
- Sugar Warehouse

You can edit or delete these and add your own locations.

## Browser Compatibility

Works in all modern browsers with LocalStorage support:

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

Mobile browsers (iOS Safari, Chrome Android) are fully supported with a bottom-sheet control panel.

## License

MIT — Free to use and modify for personal or commercial truck route planning.
