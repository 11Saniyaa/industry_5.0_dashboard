from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
import requests
from bs4 import BeautifulSoup
import json
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)

# Load data
def load_data():
    try:
        # Load GPU data
        gpu_data = pd.read_csv('../data/gpu_clusters.csv')
        
        # Load carbon emissions data (treating as CSV since it's actually CSV format)
        carbon_data = pd.read_csv('../data/carbon-monitor-Power-maingraphdatas.xlsx')
        
        return gpu_data, carbon_data
    except Exception as e:
        print(f"Error loading data: {e}")
        return None, None

gpu_data, carbon_data = load_data()

@app.route('/api/top-countries', methods=['GET'])
def get_top_countries():
    """Get top 5 countries by GPU usage and carbon emissions"""
    try:
        # Top 5 by GPU usage
        top_gpu = gpu_data.nlargest(5, 'GPU_Usage').to_dict('records')
        
        # Top 5 by latest carbon emissions (2024)
        latest_emissions = carbon_data[carbon_data['Year'] == 2024].nlargest(5, 'Carbon_Emissions')
        top_carbon = latest_emissions.to_dict('records')
        
        return jsonify({
            'top_gpu': top_gpu,
            'top_carbon': top_carbon
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/emissions', methods=['GET'])
def get_emissions():
    """Get carbon emissions data for all countries"""
    try:
        emissions_dict = {}
        for country in carbon_data['Country'].unique():
            country_data = carbon_data[carbon_data['Country'] == country]
            emissions_dict[country] = {
                'years': country_data['Year'].tolist(),
                'emissions': country_data['Carbon_Emissions'].tolist()
            }
        return jsonify(emissions_dict)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/country/<country_name>', methods=['GET'])
def get_country_data(country_name):
    """Get specific country data"""
    try:
        # Get GPU usage
        gpu_country = gpu_data[gpu_data['Country'] == country_name]
        gpu_usage = gpu_country['GPU_Usage'].iloc[0] if not gpu_country.empty else 0
        
        # Get carbon emissions (latest year - 2024)
        carbon_country = carbon_data[carbon_data['Country'] == country_name]
        current_emissions = carbon_country['Carbon_Emissions'].iloc[-1] if not carbon_country.empty else 0
        emissions_trend = {
            'years': carbon_country['Year'].tolist(),
            'emissions': carbon_country['Carbon_Emissions'].tolist()
        }
        
        return jsonify({
            'country': country_name,
            'gpu_usage': gpu_usage,
            'current_emissions': current_emissions,
            'emissions_trend': emissions_trend
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/predict', methods=['GET'])
def predict_emissions():
    """Predict future carbon emissions using linear regression"""
    try:
        predictions = {}
        
        for country in carbon_data['Country'].unique():
            country_data = carbon_data[carbon_data['Country'] == country]
            if len(country_data) < 2:
                continue
                
            # Prepare data for linear regression
            X = country_data['Year'].values.reshape(-1, 1)
            y = country_data['Carbon_Emissions'].values
            
            # Train model
            model = LinearRegression()
            model.fit(X, y)
            
            # Predict next 5 years (2025-2029)
            future_years = np.array([[2025], [2026], [2027], [2028], [2029]])
            future_predictions = model.predict(future_years)
            
            # Calculate growth rate
            if len(y) > 1:
                growth_rate = ((y[-1] - y[0]) / y[0]) * 100 if y[0] != 0 else 0
            else:
                growth_rate = 0
            
            predictions[country] = {
                'future_years': future_years.flatten().tolist(),
                'predictions': future_predictions.tolist(),
                'growth_rate': round(growth_rate, 2),
                'current_emission': float(y[-1]) if len(y) > 0 else 0
            }
        
        # Calculate global predictions
        global_predictions = []
        for year in [2025, 2026, 2027, 2028, 2029]:
            year_total = sum(pred['predictions'][year-2025] for pred in predictions.values() 
                           if len(pred['predictions']) > year-2025)
            global_predictions.append(year_total)
        
        return jsonify({
            'country_predictions': predictions,
            'global_predictions': {
                'years': [2025, 2026, 2027, 2028, 2029],
                'emissions': global_predictions
            }
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/news', methods=['GET'])
def get_news():
    """Get latest news about Industry 5.0 and environmental technology"""
    try:
        # Simulate news data (in real implementation, you'd scrape from news sources)
        news_data = [
            {
                'title': 'Industry 5.0 Revolutionizes Manufacturing with AI and Sustainability',
                'summary': 'New technologies in Industry 5.0 are reducing carbon footprints while increasing efficiency.',
                'link': 'https://example.com/news1',
                'date': '2024-01-15'
            },
            {
                'title': 'Green Technology Adoption Accelerates in Industrial Sector',
                'summary': 'Companies worldwide are investing in sustainable manufacturing practices.',
                'link': 'https://example.com/news2',
                'date': '2024-01-14'
            },
            {
                'title': 'AI-Powered Energy Management Reduces Industrial Emissions',
                'summary': 'Smart systems are helping industries optimize energy usage and reduce environmental impact.',
                'link': 'https://example.com/news3',
                'date': '2024-01-13'
            }
        ]
        
        return jsonify(news_data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/countries', methods=['GET'])
def get_countries():
    """Get list of all countries"""
    try:
        countries = sorted(gpu_data['Country'].unique().tolist())
        return jsonify(countries)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
