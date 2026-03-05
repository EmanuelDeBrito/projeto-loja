import { data } from "../data/data"

export const getAllProducts = () => {
    return data.products
}

export const getProductById = (productId: number) => {
    return data.products.find(product => product.id === productId)
}

export const getProductsByCategory = (idCategory: number) => {
    return data.products.filter(product => product.idCategory === idCategory)
}