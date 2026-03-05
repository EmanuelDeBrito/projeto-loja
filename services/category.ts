import { data } from "../data/data"

export const getAllCategories = () => {
    return data.categories
}

export const getCategoryById = (id: number) => {
    return data.categories.find(category => category.id === id)
}