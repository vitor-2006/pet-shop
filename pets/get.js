import { Pet } from "./schema.js"

export const getPet = async (req, res) => {
    try {
        return await Pet.find()
    } catch (error) {
        console.log('erro ao buscar Pets', error.message)
        throw error
    }
}