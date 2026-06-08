# SETU — Disaster Response & Underwater Search Coordination Platform

**SETU** (meaning "Bridge") is an integrated disaster response and underwater search coordination platform designed for the **Lumbini Province Police Office**, Nepal. Built for **Hack4Safety 2083** under **Theme 1: Public Safety, Emergency & Support**, the platform coordinates live incident reports, tracks emergency resources, predicts river drift, and logs missing persons.

---

## 🌟 Key Modules

### 🚨 1. War Room (Active Operations)
* **Live Incident Feeds**: Interactive logs showing critical incidents (e.g., vehicle river plunges, road erosion) with priorities and statuses.
* **Resource Board**: Real-time deployment tracking for agencies like the Armed Police Force (APF), Nepal Army, and Local Government assets (boats, personnel, medical units).
* **Interactive Map**: Built on Leaflet and OpenStreetMap, showing GPS coordinates of active incidents, agency base locations, and automated search zones.
* **Analytics**: Live resource availability visualization (Available vs. Deployed) powered by Recharts.

### 🌊 2. Drift Zone Predictor
* **Probabilistic Drift Modeling**: Calculates the potential drift path of sunken objects or vehicles in fast-flowing rivers (West Rapti, Babai, Tinau).
* **Live Hydrological Integration**: Uses real-time flow data (e.g., DHM Kusum Station) to adjust search radii.
* **Visual Search Zones**: Highlights High-Probability Red Zones and Possible Yellow Zones on the map to narrow search areas from miles to a few hundred meters.

### 👥 3. Missing Persons Registry
* **AI-Assisted Identity Matching**: Automatically compares "Reported Missing" logs against "Field Found" records based on age, gender, clothing color, and physical marks.
* **Match Confidence Ratings**: Flags potential matches with confidence percentages (e.g., 94% match) and facilitates rapid verification, contact dispatch, and slip handover.

---

## 🛠️ Tech Stack & Architecture

* **Frontend**: React 18 (UMD), HTML5, CSS3
* **Transpilation**: Babel Standalone (JSX support)
* **Mapping**: Leaflet.js & OpenStreetMap
* **Data Visualization**: Recharts UMD (with Prop-Types)
* **Fonts**: IBM Plex Sans, IBM Plex Mono, DM Sans (Google Fonts)

---

## 🚀 How to Run Locally

Since the application fetches component scripts dynamically and transpiles them on-the-fly, running it requires a local web server (to bypass CORS restrictions on the `file://` protocol).

### Option 1: Using Node.js (npx)
Simply run this command in the project directory:
```bash
npx http-server -p 3000
```
Then, open your browser and go to `http://localhost:3000`.

### Option 2: Using Python
For Python 3:
```bash
python -m http.server 3000
```
Then, open your browser and go to `http://localhost:3000`.

---

*Developed for the Nepal Police | Hack4Safety 2083*
