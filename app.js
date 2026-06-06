/**
 * THE ORIGINS - Main Application JavaScript
 * Routing, data management, and interactivity
 */

// ============================================================================
// 1. GLOBAL STATE
// ============================================================================

const AppState = {
  currentPage: 'home',
  selectedYear: 1897,
  selectedEra: 'era-5',
  searchQuery: '',
  data: null,
  
  init() {
    this.loadData();
    this.setupRouting();
  },
  
  loadData() {
    // In production, this would be an API call
    // For now, we'll fetch the data-model.json
    fetch('data-model.json')
      .then(res => res.json())
      .then(data => {
        this.data = data;
        this.render();
      })
      .catch(err => console.error('Failed to load data:', err));
  },
  
  setupRouting() {
    window.addEventListener('popstate', () => this.handleRoute());
    document.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const hash = e.target.getAttribute('href').substring(1);
        this.navigate(hash);
      }
    });
  },
  
  navigate(page) {
    this.currentPage = page;
    window.history.pushState({ page }, '', `#${page}`);
    this.render();
  },
  
  handleRoute() {
    const hash = window.location.hash.substring(1) || 'home';
    this.navigate(hash);
  },
  
  render() {
    const app = document.getElementById('app');
    if (!app) return;
    
    switch (this.currentPage) {
      case 'timeline':
        app.innerHTML = this.renderTimelineExplorer();
        break;
      case 'year':
        app.innerHTML = this.renderYearView();
        break;
      case 'search':
        app.innerHTML = this.renderSearch();
        break;
      default:
        app.innerHTML = this.renderHome();
    }
    
    this.attachEventListeners();
    window.scrollTo(0, 0);
  },
  
  renderHome() {
    const stats = this.getStatistics();
    return `
      <section class="hero">
        <div class="hero-decoration accent-1"></div>
        <div class="hero-decoration accent-2"></div>
        
        <div class="hero-content">
          <div class="hero-badge">The Encyclopedia of Human History</div>
          <h1 class="hero-title">The Origins</h1>
          <p class="hero-subtitle">
            Explore the complete story of humanity, from the first sparks of life to the modern age.
          </p>
          <p class="hero-description">
            A meticulously curated digital archive documenting the evolution of human civilization. 
            Discover pivotal moments, transformative eras, and the interconnected story that shaped our world. 
            From ancient origins to contemporary times, experience history like never before.
          </p>
          
          <div class="hero-buttons">
            <a href="#timeline" class="btn btn-primary">Begin Journey</a>
            <a href="#timeline" class="btn btn-secondary">Explore Timeline</a>
          </div>
        </div>
        
        <div class="timeline-visual"></div>
        
        <div class="hero-stats">
          <div class="stat">
            <div class="stat-number">${stats.eras}</div>
            <div class="stat-label">Historical Eras</div>
          </div>
          <div class="stat">
            <div class="stat-number">${stats.events}</div>
            <div class="stat-label">Events Documented</div>
          </div>
          <div class="stat">
            <div class="stat-number">${stats.civilizations}</div>
            <div class="stat-label">Civilizations</div>
          </div>
        </div>
        
        <div class="scroll-indicator">
          <span>Scroll to discover</span>
          <div class="scroll-mouse"></div>
        </div>
      </section>
    `;
  },
  
  renderTimelineExplorer() {
    if (!this.data) return '<div class="loading">Loading...</div>';
    
    const eras = this.data.eras;
    const currentEra = eras.find(e => e.id === this.selectedEra) || eras[5];
    
    return `
      <section class="timeline-explorer">
        <div class="container">
          <div class="timeline-header">
            <h1>Timeline Explorer</h1>
            <p>Explore humanity's history across eras, centuries, and years</p>
          </div>
          
          <div class="timeline-controls">
            <div class="era-selector">
              <h3>Select Era</h3>
              <div class="era-grid">
                ${eras.map(era => `
                  <button class="era-button ${era.id === this.selectedEra ? 'active' : ''}" 
                          data-era="${era.id}" 
                          style="background: ${era.color}20; border-color: ${era.color};">
                    <span class="era-name">${era.name}</span>
                    <span class="era-duration">${Math.abs(era.endYear - era.startYear)}y</span>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
          
          <div class="era-detail">
            <h2>${currentEra.name}</h2>
            <p>${currentEra.description}</p>
            <div class="era-timeline">
              <div class="timeline-bar">
                <span class="start">${currentEra.startYear > 0 ? currentEra.startYear : Math.abs(currentEra.startYear) + ' BCE'}</span>
                <span class="end">${currentEra.endYear > 0 ? currentEra.endYear : Math.abs(currentEra.endYear) + ' BCE'}</span>
              </div>
            </div>
            <div class="era-events">
              <h3>Major Events (${currentEra.events})</h3>
              <div class="events-grid">
                ${this.data.sampleEvents
                  .filter(e => e.era === currentEra.name)
                  .slice(0, 6)
                  .map(event => `
                    <div class="event-card">
                      <h4>${event.title}</h4>
                      <p>${event.year > 0 ? event.year : Math.abs(event.year) + ' BCE'}</p>
                      <span class="category-badge" style="background: ${this.getCategoryColor(event.category)}40;">${event.category}</span>
                    </div>
                  `).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },
  
  renderYearView() {
    if (!this.data) return '<div class="loading">Loading...</div>';
    
    const year = this.selectedYear;
    const events = this.data.sampleEvents.filter(e => e.year === year);
    
    return `
      <section class="year-view">
        <div class="container">
          <div class="year-header">
            <h1>${year}</h1>
            <p>Events and developments across the world</p>
          </div>
          
          <div class="year-content">
            <div class="year-stats">
              <div class="stat-box">
                <h3>Events</h3>
                <div class="number">${events.length}</div>
              </div>
              <div class="stat-box">
                <h3>Categories</h3>
                <div class="number">${new Set(events.map(e => e.category)).size}</div>
              </div>
            </div>
            
            <div class="events-by-category">
              <h2>Events by Category</h2>
              <div class="category-events">
                ${Array.from(new Set(events.map(e => e.category)))
                  .map(category => `
                    <div class="category-section">
                      <h3 style="color: ${this.getCategoryColor(category)};">${category.charAt(0).toUpperCase() + category.slice(1)}</h3>
                      <div class="event-list">
                        ${events
                          .filter(e => e.category === category)
                          .map(event => `
                            <div class="event-item">
                              <h4>${event.title}</h4>
                              <p>${event.description}</p>
                              <span class="location">${event.location}</span>
                            </div>
                          `).join('')}
                      </div>
                    </div>
                  `).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },
  
  renderSearch() {
    if (!this.data) return '<div class="loading">Loading...</div>';
    
    const query = this.searchQuery.toLowerCase();
    const results = {
      events: this.data.sampleEvents.filter(e => 
        e.title.toLowerCase().includes(query) || 
        e.description.toLowerCase().includes(query)
      ),
      eras: this.data.eras.filter(e => 
        e.name.toLowerCase().includes(query) || 
        e.description.toLowerCase().includes(query)
      ),
      civilizations: this.data.civilizations.filter(c => 
        c.name.toLowerCase().includes(query) || 
        c.achievements.some(a => a.toLowerCase().includes(query))
      )
    };
    
    return `
      <section class="search-results">
        <div class="container">
          <div class="search-header">
            <h1>Search Results</h1>
            <p>Found ${results.events.length + results.eras.length + results.civilizations.length} results for "${this.searchQuery}"</p>
          </div>
          
          <div class="results-grid">
            ${results.events.length > 0 ? `
              <div class="result-section">
                <h2>Events (${results.events.length})</h2>
                <div class="result-list">
                  ${results.events.slice(0, 5).map(e => `
                    <div class="result-item">
                      <h3>${e.title}</h3>
                      <p>${e.description}</p>
                      <span class="meta">${e.year} • ${e.category}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
            
            ${results.eras.length > 0 ? `
              <div class="result-section">
                <h2>Eras (${results.eras.length})</h2>
                <div class="result-list">
                  ${results.eras.map(e => `
                    <div class="result-item">
                      <h3>${e.name}</h3>
                      <p>${e.description}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
            
            ${results.civilizations.length > 0 ? `
              <div class="result-section">
                <h2>Civilizations (${results.civilizations.length})</h2>
                <div class="result-list">
                  ${results.civilizations.map(c => `
                    <div class="result-item">
                      <h3>${c.name}</h3>
                      <p>${c.region}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      </section>
    `;
  },
  
  getStatistics() {
    if (!this.data) return { eras: 0, events: 0, civilizations: 0 };
    return {
      eras: this.data.eras.length,
      events: this.data.sampleEvents.length,
      civilizations: this.data.civilizations.length
    };
  },
  
  getCategoryColor(category) {
    const colors = {
      politics: '#ff6b6b',
      science: '#4ecdc4',
      culture: '#ffe66d',
      technology: '#95e1d3',
      war: '#ff8c42',
      economy: '#a8e6cf',
      religion: '#c9b1ff',
      exploration: '#ffd3b6',
      architecture: '#ff9999',
      art: '#ffb3ba',
      medicine: '#ff69b4',
      philosophy: '#87ceeb'
    };
    return colors[category] || '#6366f1';
  },
  
  attachEventListeners() {
    // Era buttons
    document.querySelectorAll('.era-button').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.selectedEra = e.currentTarget.dataset.era;
        this.render();
      });
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        if (this.searchQuery) {
          this.navigate('search');
        }
      });
    }
  }
};

// ============================================================================
// 2. INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  AppState.init();
});
