const appConfig = {
    name: 'VRTA',
    version: '1.0.0',
    author: 'Nalen Team',
    backend: 'http://localhost:8000',
}

export const API_ENDPOINTS = {
    products: appConfig.backend + '/product',
    category: appConfig.backend + '/category',
    users: appConfig.backend + '/users',
    dashboard: appConfig.backend + '/dashboard',
}