# 🌍 Industry 5.0 Environmental Impact Dashboard

A comprehensive web dashboard that visualizes and analyzes the environmental impact of Industry 5.0 technologies using real-time data, machine learning predictions, and interactive visualizations.

## 🚀 Features

### 📊 **Interactive Dashboard**
- **Real-time Data Visualization** - Live updates from multiple APIs
- **Country-wise Analysis** - Detailed breakdown by country
- **Machine Learning Predictions** - 5-year emission forecasts
- **Responsive Design** - Works on all devices

### 🌐 **Real-Time Integration**
- **Live News Updates** - Industry 5.0 and environmental news
- **Carbon Intensity Monitoring** - Real-time India carbon data
- **Weather Information** - Location-based weather data
- **Auto-refresh** - Data updates every 5-60 minutes

### 📈 **Data Analysis**
- **GPU Usage Tracking** - Country-wise GPU utilization
- **Carbon Emission Trends** - Historical and predicted data
- **Growth Rate Analysis** - CAGR calculations
- **Interactive Charts** - Filterable and zoomable visualizations

## 🛠️ Tech Stack

### **Frontend**
- **HTML5, CSS3, JavaScript** - Core web technologies
- **Bootstrap 5** - Responsive UI framework
- **Chart.js** - Interactive data visualization
- **Font Awesome** - Professional icons

### **Backend** (Optional)
- **Python 3.7+** - Core programming language
- **Flask** - Web framework
- **Pandas, NumPy** - Data processing
- **Scikit-learn** - Machine learning predictions

### **APIs & Data Sources**
- **Built-in Browser APIs** - Geolocation, localStorage
- **Free Public APIs** - Weather, Carbon Intensity, RSS feeds
- **Real CSV/Excel Data** - GPU usage and carbon emissions

## 📁 Project Structure

```
industry-5.0-dashboard/
├── 📁 docs/                          # Documentation
│   ├── API.md                        # API documentation
│   ├── DEPLOYMENT.md                 # Deployment guide
│   └── CONTRIBUTING.md               # Contribution guidelines
├── 📁 src/                           # Source code
│   ├── 📁 frontend/                  # Frontend application
│   │   ├── index.html                # Main HTML file
│   │   ├── script.js                 # JavaScript functionality
│   │   └── styles.css                # Custom CSS
│   ├── 📁 backend/                   # Backend API (optional)
│   │   ├── app.py                    # Flask application
│   │   └── requirements.txt          # Python dependencies
│   └── 📁 standalone/                # Standalone version
│       └── simple-dashboard.html     # Single-file dashboard
├── 📁 data/                          # Data files
│   ├── gpu_clusters.csv              # GPU usage data
│   └── carbon-emissions.xlsx         # Carbon emissions data
├── 📁 assets/                        # Static assets
│   ├── 📁 images/                    # Images and screenshots
│   └── 📁 icons/                     # Custom icons
├── .gitignore                        # Git ignore rules
├── LICENSE                           # MIT License
└── README.md                         # This file
```

## 🚀 Quick Start

### **Option 1: Standalone Dashboard (Recommended)**
```bash
# Clone the repository
git clone https://github.com/yourusername/industry-5.0-dashboard.git
cd industry-5.0-dashboard

# Open the standalone dashboard
open src/standalone/simple-dashboard.html
# or simply double-click the file
```

### **Option 2: Full-Stack Application**
```bash
# Clone the repository
git clone https://github.com/yourusername/industry-5.0-dashboard.git
cd industry-5.0-dashboard

# Setup backend
cd src/backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py

# Open frontend
cd ../frontend
# Open index.html in your browser
```

## 📊 Data Sources

### **GPU Usage Data**
- NVIDIA and AMD quarterly reports
- Industry research papers
- AI/ML adoption statistics

### **Carbon Emissions Data**
- Global Carbon Project
- International Energy Agency (IEA)
- EPA and government reports

### **Real-Time APIs**
- **Carbon Intensity**: UK National Grid API
- **Weather**: wttr.in API
- **News**: RSS feeds from tech sources

## 🎯 Key Insights

### **Current Trends (2024)**
- **Global GPU Usage**: Increasing adoption of AI/ML technologies
- **Carbon Emissions**: Mixed trends across countries
- **Industry 5.0 Impact**: Both positive and negative environmental effects

### **Predictions (2025-2029)**
- **Growth Rate**: ~1.3% annual increase in global emissions
- **Technology Impact**: Higher efficiency vs. increased energy consumption
- **Regional Variations**: Different patterns across countries


---

**Made with ❤️ for environmental awareness and Industry 5.0 research**