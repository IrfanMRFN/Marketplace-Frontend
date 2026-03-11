export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stockQuantity: number;
}

export interface CreateProductRequest {
    name: string;
    description: string;
    price: number;
    stockQuantity: number;
}