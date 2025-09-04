export interface IDashboardResponse {
    data: {
        users: number
        products: number
        categories: number
    }
}

export interface IDashboardProductResponse {
    data: {
        createdAt: Date
        total: number
    }[]
}