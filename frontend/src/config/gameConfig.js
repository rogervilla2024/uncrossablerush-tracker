/**
 * Uncrossable Rush Tracker - Game Configuration
 * Fast road-crossing minigame by Evoplay
 */

export const gameConfig = {
  // Stats Page Config
  gameId: 'uncrossablerush',
  apiBaseUrl: import.meta.env.VITE_API_URL || 'http://localhost:8019',

  // Game Information
  name: 'Uncrossable Rush',
  provider: 'Evoplay',
  type: 'fast-road-crossing',
  description: 'A fast-paced road crossing game with quick decisions and speed-based multipliers',

  // Game Mechanics
  rtp: 96.0, // Return to Player percentage
  houseEdge: 4.0, // House edge percentage
  maxMultiplier: 5000, // Maximum potential multiplier (5,000x)
  maxLanes: 5, // Maximum lanes that can be crossed

  // Lane Configuration
  lanes: {
    count: 5,
    labels: ['Lane 1', 'Lane 2', 'Lane 3', 'Lane 4', 'Lane 5'],
    colors: {
      safe: '#10b981', // Emerald for safe crossing
      danger: '#f59e0b', // Amber for hit/danger
      current: '#34d399', // Light emerald for current position
    },
  },

  // Outcomes
  outcomes: {
    crossed: {
      label: 'Crossed',
      color: '#10b981',
      icon: 'check',
    },
    hit: {
      label: 'Hit',
      color: '#f59e0b',
      icon: 'x',
    },
  },

  // API Configuration
  api: {
    baseUrl: '/api',
    wsUrl: '/ws',
    endpoints: {
      stats: '/stats',
      history: '/history',
      laneStats: '/lane-stats',
      recentCrossings: '/recent-crossings',
    },
  },

  // Domain
  domain: 'uncrossablerushtracker.com',
  ports: {
    frontend: 3019,
    backend: 8019,
  },

  // UI Configuration
  ui: {
    historyLimit: 100, // Maximum items in history display
    liveFeedLimit: 20, // Maximum items in live feed
    refreshInterval: 5000, // Stats refresh interval (ms)
    chartColors: {
      primary: '#10b981',
      secondary: '#34d399',
      success: '#10b981',
      danger: '#f59e0b',
      neutral: '#6b7280',
    },
  },

  // Theme
  theme: {
    primary: '#10b981', // Emerald
    secondary: '#34d399', // Light Emerald
    accent: '#f59e0b', // Amber
    background: '#051210',
    surface: '#0a1a14',
    border: '#153d2c',
  },

  // Disclaimer text
  disclaimer: {
    affiliation: 'UncrossableRushTracker.com is NOT affiliated with, endorsed by, or connected to Evoplay in any way. This is an independent statistics tracking service.',
    gambling: 'Gambling involves risk. Please gamble responsibly. If you have a gambling problem, seek help at BeGambleAware.org or call 1-800-522-4700.',
    educational: 'This platform is for educational and informational purposes only. Past results do not predict future outcomes.',
    fallacy: 'Remember: Each crossing is independent. Past lane success or failure does not influence future results (Gambler\'s Fallacy).',
  },

  // Contact Information
  contact: {
    general: 'contact@uncrossablerushtracker.com',
    support: 'support@uncrossablerushtracker.com',
    legal: 'legal@uncrossablerushtracker.com',
  },
};

// Lane multiplier configuration (example payouts)
export const laneMultipliers = {
  0: 1.0, // Starting position (no crossing)
  1: 1.3, // Lane 1 crossed
  2: 1.8, // Lane 2 crossed
  3: 2.5, // Lane 3 crossed
  4: 4.0, // Lane 4 crossed
  5: 10.0, // All 5 lanes crossed (varies)
};

// Statistics display configuration
export const statsConfig = {
  laneSuccessRates: {
    label: 'Lane Success Rates',
    description: 'Percentage of successful crossings per lane',
    format: 'percentage',
  },
  totalCrossings: {
    label: 'Total Crossings',
    description: 'Total number of lane crossing attempts tracked',
    format: 'number',
  },
  avgLanesCrossed: {
    label: 'Avg Lanes Crossed',
    description: 'Average number of lanes crossed per round',
    format: 'decimal',
  },
  hitRate: {
    label: 'Hit Rate',
    description: 'Percentage of rounds ending in a hit',
    format: 'percentage',
  },
};

export default gameConfig;
