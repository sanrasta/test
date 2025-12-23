/**
 * Chart rendering module for visualizing workout and calorie statistics
 * Uses Chart.js library for creating interactive charts
 */

const ChartManager = {
  charts: {},

  /**
   * Initialize a workout progress chart
   * @param {string} canvasId - Canvas element ID
   * @param {Object} data - Chart data
   */
  initWorkoutChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    // Destroy existing chart if it exists
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }

    this.charts[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.labels || [],
        datasets: [{
          label: 'Workouts Completed',
          data: data.values || [],
          borderColor: '#2563eb',
          backgroundColor: 'rgba(37, 99, 235, 0.1)',
          borderWidth: 2,
          tension: 0.4,
          fill: true,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: '#2563eb',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              color: '#0f172a',
              font: {
                size: 12,
                weight: '500'
              },
              padding: 15,
              usePointStyle: true
            }
          },
          tooltip: {
            backgroundColor: '#1e293b',
            titleColor: '#ffffff',
            bodyColor: '#e2e8f0',
            borderColor: '#334155',
            borderWidth: 1,
            padding: 12,
            displayColors: true,
            callbacks: {
              label: function(context) {
                return context.dataset.label + ': ' + context.parsed.y + ' workouts';
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              color: '#64748b',
              font: {
                size: 11
              },
              stepSize: 1
            },
            grid: {
              color: '#e2e8f0',
              drawBorder: false
            }
          },
          x: {
            ticks: {
              color: '#64748b',
              font: {
                size: 11
              }
            },
            grid: {
              display: false,
              drawBorder: false
            }
          }
        }
      }
    });

    return this.charts[canvasId];
  },

  /**
   * Initialize a calories burned chart
   * @param {string} canvasId - Canvas element ID
   * @param {Object} data - Chart data
   */
  initCaloriesChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    // Destroy existing chart if it exists
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }

    this.charts[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.labels || [],
        datasets: [{
          label: 'Calories Burned',
          data: data.values || [],
          backgroundColor: 'rgba(16, 185, 129, 0.8)',
          borderColor: '#10b981',
          borderWidth: 2,
          borderRadius: 6,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              color: '#0f172a',
              font: {
                size: 12,
                weight: '500'
              },
              padding: 15,
              usePointStyle: true
            }
          },
          tooltip: {
            backgroundColor: '#1e293b',
            titleColor: '#ffffff',
            bodyColor: '#e2e8f0',
            borderColor: '#334155',
            borderWidth: 1,
            padding: 12,
            displayColors: true,
            callbacks: {
              label: function(context) {
                return context.dataset.label + ': ' + context.parsed.y + ' kcal';
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              color: '#64748b',
              font: {
                size: 11
              },
              callback: function(value) {
                return value + ' kcal';
              }
            },
            grid: {
              color: '#e2e8f0',
              drawBorder: false
            }
          },
          x: {
            ticks: {
              color: '#64748b',
              font: {
                size: 11
              }
            },
            grid: {
              display: false,
              drawBorder: false
            }
          }
        }
      }
    });

    return this.charts[canvasId];
  },

  /**
   * Initialize a workout distribution chart (by category)
   * @param {string} canvasId - Canvas element ID
   * @param {Object} data - Chart data
   */
  initDistributionChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    // Destroy existing chart if it exists
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }

    this.charts[canvasId] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: data.labels || [],
        datasets: [{
          data: data.values || [],
          backgroundColor: [
            '#2563eb',
            '#10b981',
            '#f59e0b',
            '#8b5cf6',
            '#ef4444',
            '#06b6d4'
          ],
          borderColor: '#ffffff',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'right',
            labels: {
              color: '#0f172a',
              font: {
                size: 12,
                weight: '500'
              },
              padding: 12,
              usePointStyle: true,
              generateLabels: function(chart) {
                const data = chart.data;
                if (data.labels.length && data.datasets.length) {
                  return data.labels.map((label, i) => {
                    const value = data.datasets[0].data[i];
                    const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
                    const percentage = ((value / total) * 100).toFixed(1);
                    return {
                      text: `${label} (${percentage}%)`,
                      fillStyle: data.datasets[0].backgroundColor[i],
                      hidden: false,
                      index: i
                    };
                  });
                }
                return [];
              }
            }
          },
          tooltip: {
            backgroundColor: '#1e293b',
            titleColor: '#ffffff',
            bodyColor: '#e2e8f0',
            borderColor: '#334155',
            borderWidth: 1,
            padding: 12,
            displayColors: true,
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.parsed;
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = ((value / total) * 100).toFixed(1);
                return `${label}: ${value} workouts (${percentage}%)`;
              }
            }
          }
        }
      }
    });

    return this.charts[canvasId];
  },

  /**
   * Initialize a progress tracking chart (weight, measurements, etc.)
   * @param {string} canvasId - Canvas element ID
   * @param {Object} data - Chart data with multiple datasets
   */
  initProgressChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    // Destroy existing chart if it exists
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }

    const datasets = data.datasets.map((dataset, index) => {
      const colors = ['#2563eb', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];
      return {
        label: dataset.label,
        data: dataset.values,
        borderColor: colors[index % colors.length],
        backgroundColor: colors[index % colors.length] + '20',
        borderWidth: 2,
        tension: 0.4,
        fill: false,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: colors[index % colors.length],
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2
      };
    });

    this.charts[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.labels || [],
        datasets: datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              color: '#0f172a',
              font: {
                size: 12,
                weight: '500'
              },
              padding: 15,
              usePointStyle: true
            }
          },
          tooltip: {
            backgroundColor: '#1e293b',
            titleColor: '#ffffff',
            bodyColor: '#e2e8f0',
            borderColor: '#334155',
            borderWidth: 1,
            padding: 12,
            displayColors: true,
            mode: 'index',
            intersect: false
          }
        },
        scales: {
          y: {
            beginAtZero: false,
            ticks: {
              color: '#64748b',
              font: {
                size: 11
              }
            },
            grid: {
              color: '#e2e8f0',
              drawBorder: false
            }
          },
          x: {
            ticks: {
              color: '#64748b',
              font: {
                size: 11
              }
            },
            grid: {
              display: false,
              drawBorder: false
            }
          }
        }
      }
    });

    return this.charts[canvasId];
  },

  /**
   * Update chart data
   * @param {string} canvasId - Canvas element ID
   * @param {Object} newData - New chart data
   */
  updateChart(canvasId, newData) {
    const chart = this.charts[canvasId];
    if (!chart) return;

    chart.data.labels = newData.labels || chart.data.labels;
    
    if (newData.values) {
      chart.data.datasets[0].data = newData.values;
    } else if (newData.datasets) {
      newData.datasets.forEach((dataset, index) => {
        if (chart.data.datasets[index]) {
          chart.data.datasets[index].data = dataset.values;
        }
      });
    }

    chart.update();
  },

  /**
   * Destroy a chart instance
   * @param {string} canvasId - Canvas element ID
   */
  destroyChart(canvasId) {
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
      delete this.charts[canvasId];
    }
  },

  /**
   * Destroy all chart instances
   */
  destroyAllCharts() {
    Object.keys(this.charts).forEach(canvasId => {
      this.destroyChart(canvasId);
    });
  },

  /**
   * Get chart instance
   * @param {string} canvasId - Canvas element ID
   * @returns {Chart|null}
   */
  getChart(canvasId) {
    return this.charts[canvasId] || null;
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ChartManager;
}
