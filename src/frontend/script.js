// Industry 5.0 Environmental Impact Dashboard - JavaScript

const API_BASE_URL = 'http://localhost:5000/api';
let currentPage = 'overview';
let charts = {};
let allCountries = [];
let emissionsData = {};
let predictionsData = {};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadCountries();
    loadOverviewData();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    const countrySelect = document.getElementById('country-select');
    if (countrySelect) {
        countrySelect.addEventListener('change', handleCountrySelection);
    }
}

// Show/hide pages
function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.style.display = 'none';
    });
    
    // Show selected page
    document.getElementById(pageName + '-page').style.display = 'block';
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    event.target.classList.add('active');
    
    currentPage = pageName;
    
    // Load page-specific data
    switch(pageName) {
        case 'overview':
            loadOverviewData();
            break;
        case 'trends':
            loadTrendsData();
            break;
        case 'predictions':
            loadPredictionsData();
            break;
    }
}

// Load countries list
async function loadCountries() {
    try {
        showLoading(true);
        const response = await fetch(`${API_BASE_URL}/countries`);
        const countries = await response.json();
        
        allCountries = countries;
        populateCountrySelect(countries);
        showLoading(false);
    } catch (error) {
        console.error('Error loading countries:', error);
        showLoading(false);
    }
}

// Populate country select dropdown
function populateCountrySelect(countries) {
    const select = document.getElementById('country-select');
    if (select) {
        select.innerHTML = '<option value="">Choose a country...</option>';
        countries.forEach(country => {
            const option = document.createElement('option');
            option.value = country;
            option.textContent = country;
            select.appendChild(option);
        });
    }
}

// Load overview page data
async function loadOverviewData() {
    try {
        showLoading(true);
        const response = await fetch(`${API_BASE_URL}/top-countries`);
        const data = await response.json();
        
        populateTopCountries(data.top_gpu, data.top_carbon);
        showLoading(false);
    } catch (error) {
        console.error('Error loading overview data:', error);
        showLoading(false);
    }
}

// Populate top countries lists
function populateTopCountries(topGpu, topCarbon) {
    // Top GPU countries
    const gpuList = document.getElementById('top-gpu-list');
    if (gpuList) {
        gpuList.innerHTML = '';
        topGpu.forEach((country, index) => {
            const item = document.createElement('div');
            item.className = 'list-group-item';
            item.innerHTML = `
                <div class="country-item">
                    <div>
                        <span class="badge bg-primary me-2">${index + 1}</span>
                        <span class="country-name">${country.Country}</span>
                    </div>
                    <span class="country-value">${country.GPU_Usage}%</span>
                </div>
            `;
            gpuList.appendChild(item);
        });
    }
    
    // Top Carbon countries
    const carbonList = document.getElementById('top-carbon-list');
    if (carbonList) {
        carbonList.innerHTML = '';
        topCarbon.forEach((country, index) => {
            const item = document.createElement('div');
            item.className = 'list-group-item';
            item.innerHTML = `
                <div class="country-item">
                    <div>
                        <span class="badge bg-danger me-2">${index + 1}</span>
                        <span class="country-name">${country.Country}</span>
                    </div>
                    <span class="country-value">${country.Carbon_Emissions} Gt</span>
                </div>
            `;
            carbonList.appendChild(item);
        });
    }
}

// Handle country selection
async function handleCountrySelection(event) {
    const countryName = event.target.value;
    if (!countryName) {
        document.getElementById('country-details').innerHTML = '<p class="text-muted">Select a country to view details</p>';
        return;
    }
    
    try {
        showLoading(true);
        const response = await fetch(`${API_BASE_URL}/country/${encodeURIComponent(countryName)}`);
        const data = await response.json();
        
        displayCountryDetails(data);
        showLoading(false);
    } catch (error) {
        console.error('Error loading country data:', error);
        showLoading(false);
    }
}

// Display country details
function displayCountryDetails(data) {
    const detailsContainer = document.getElementById('country-details');
    detailsContainer.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <h5>${data.country}</h5>
                <p><strong>GPU Usage:</strong> ${data.gpu_usage}%</p>
                <p><strong>Carbon Emissions (2024):</strong> ${data.current_emissions.toFixed(1)} Gt</p>
            </div>
            <div class="col-md-6">
                <div class="metric-card">
                    <div class="metric-value">${data.gpu_usage}%</div>
                    <div class="metric-label">GPU Usage</div>
                </div>
            </div>
        </div>
    `;
    
    // Create country trend chart
    createCountryChart(data.emissions_trend);
}

// Create country trend chart
function createCountryChart(trendData) {
    const ctx = document.getElementById('country-chart');
    if (charts.country) {
        charts.country.destroy();
    }
    
    charts.country = new Chart(ctx, {
        type: 'line',
        data: {
            labels: trendData.years,
            datasets: [{
                label: 'Carbon Emissions (Gt)',
                data: trendData.emissions,
                borderColor: '#dc3545',
                backgroundColor: 'rgba(220, 53, 69, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Emissions (Gt)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Year'
                    }
                }
            }
        }
    });
}

// Load trends page data
async function loadTrendsData() {
    try {
        showLoading(true);
        const response = await fetch(`${API_BASE_URL}/emissions`);
        emissionsData = await response.json();
        
        populateCountryFilters();
        createTrendsChart();
        showLoading(false);
    } catch (error) {
        console.error('Error loading trends data:', error);
        showLoading(false);
    }
}

// Populate country filters
function populateCountryFilters() {
    const filtersContainer = document.getElementById('country-filters');
    if (filtersContainer) {
        filtersContainer.innerHTML = '';
        
        Object.keys(emissionsData).forEach(country => {
            const checkbox = document.createElement('div');
            checkbox.className = 'form-check';
            checkbox.innerHTML = `
                <input class="form-check-input" type="checkbox" value="${country}" id="filter-${country}" checked>
                <label class="form-check-label" for="filter-${country}">
                    ${country}
                </label>
            `;
            filtersContainer.appendChild(checkbox);
        });
        
        // Add event listeners to checkboxes
        filtersContainer.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', updateTrendsChart);
        });
    }
}

// Create trends chart
function createTrendsChart() {
    const ctx = document.getElementById('trends-chart');
    if (charts.trends) {
        charts.trends.destroy();
    }
    
    const colors = [
        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
        '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0', '#FF6384'
    ];
    
    const datasets = [];
    let colorIndex = 0;
    
    Object.keys(emissionsData).forEach(country => {
        const data = emissionsData[country];
        datasets.push({
            label: country,
            data: data.emissions,
            borderColor: colors[colorIndex % colors.length],
            backgroundColor: colors[colorIndex % colors.length] + '20',
            tension: 0.4,
            hidden: false
        });
        colorIndex++;
    });
    
    charts.trends = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [2018, 2019, 2020, 2021, 2022, 2023, 2024],
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Carbon Emissions (Gt)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Year'
                    }
                }
            }
        }
    });
}

// Update trends chart based on filters
function updateTrendsChart() {
    if (!charts.trends) return;
    
    const checkboxes = document.querySelectorAll('#country-filters input[type="checkbox"]');
    checkboxes.forEach((checkbox, index) => {
        const dataset = charts.trends.data.datasets[index];
        if (dataset) {
            dataset.hidden = !checkbox.checked;
        }
    });
    
    charts.trends.update();
}

// Load predictions page data
async function loadPredictionsData() {
    try {
        showLoading(true);
        const response = await fetch(`${API_BASE_URL}/predict`);
        predictionsData = await response.json();
        
        createPredictionsChart();
        displayKeyMetrics();
        loadNews();
        showLoading(false);
    } catch (error) {
        console.error('Error loading predictions data:', error);
        showLoading(false);
    }
}

// Create predictions chart
function createPredictionsChart() {
    const ctx = document.getElementById('predictions-chart');
    if (charts.predictions) {
        charts.predictions.destroy();
    }
    
    const globalData = predictionsData.global_predictions;
    
    charts.predictions = new Chart(ctx, {
        type: 'line',
        data: {
            labels: globalData.years,
            datasets: [{
                label: 'Predicted Global Emissions (Gt)',
                data: globalData.emissions,
                borderColor: '#dc3545',
                backgroundColor: 'rgba(220, 53, 69, 0.1)',
                tension: 0.4,
                fill: true,
                borderDash: [5, 5]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Emissions (Gt)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Year'
                    }
                }
            }
        }
    });
}

// Display key metrics
function displayKeyMetrics() {
    const metricsContainer = document.getElementById('key-metrics');
    if (!metricsContainer) return;
    
    const countryPredictions = predictionsData.country_predictions;
    let totalGrowthRate = 0;
    let countryCount = 0;
    let avgPredictedEmission = 0;
    
    Object.values(countryPredictions).forEach(country => {
        totalGrowthRate += country.growth_rate;
        countryCount++;
        avgPredictedEmission += country.current_emission;
    });
    
    const avgGrowthRate = totalGrowthRate / countryCount;
    const globalPrediction2029 = predictionsData.global_predictions.emissions[4];
    
    metricsContainer.innerHTML = `
        <div class="col-md-6">
            <div class="metric-card">
                <div class="metric-value">${avgGrowthRate.toFixed(1)}%</div>
                <div class="metric-label">Average Growth Rate</div>
            </div>
        </div>
        <div class="col-md-6">
            <div class="metric-card">
                <div class="metric-value">${globalPrediction2029.toFixed(1)}</div>
                <div class="metric-label">Predicted Global Emissions 2029 (Gt)</div>
            </div>
        </div>
    `;
}

// Load news
async function loadNews() {
    try {
        const response = await fetch(`${API_BASE_URL}/news`);
        const news = await response.json();
        
        displayNews(news);
    } catch (error) {
        console.error('Error loading news:', error);
    }
}

// Display news
function displayNews(news) {
    const newsContainer = document.getElementById('news-container');
    if (!newsContainer) return;
    
    newsContainer.innerHTML = '';
    news.forEach(article => {
        const newsItem = document.createElement('div');
        newsItem.className = 'news-item';
        newsItem.innerHTML = `
            <div class="news-title">${article.title}</div>
            <div class="news-summary">${article.summary}</div>
            <div class="news-date">${article.date}</div>
            <a href="${article.link}" class="news-link" target="_blank">Read more <i class="fas fa-external-link-alt"></i></a>
        `;
        newsContainer.appendChild(newsItem);
    });
}

// Show/hide loading spinner
function showLoading(show) {
    const spinner = document.getElementById('loading-spinner');
    if (spinner) {
        spinner.style.display = show ? 'flex' : 'none';
    }
}

// Error handling
function handleError(error, message) {
    console.error(message, error);
    alert(`Error: ${message}`);
}

