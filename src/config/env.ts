// Environment variables configuration
export const env = {
  // API Configuration
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  
  // App Configuration
  APP_NAME: import.meta.env.VITE_APP_NAME || 'AnimeStore',
  APP_VERSION: import.meta.env.VITE_APP_VERSION || '1.0.0',
  
  // Authentication
  JWT_SECRET: import.meta.env.VITE_JWT_SECRET || '',
  
  // Database (if needed)
  DB_URL: import.meta.env.VITE_DB_URL || '',
  
  // API URL
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  
  // Development/Production
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
}

// Helper function to validate required environment variables
export const validateEnv = () => {
  const required = ['VITE_API_BASE_URL']
  const missing = required.filter(key => !import.meta.env[key])
  
  if (missing.length > 0) {
    console.warn('Missing environment variables:', missing)
  }
  
  return missing.length === 0
}

// Validate environment variables on import
validateEnv()
