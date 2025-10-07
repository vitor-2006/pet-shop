import { Pet } from "./schema.js"

export const deletePet = async (id) => {
    try {
        return await Pet.findByIdAndDelete(id)
    } catch (error) {
        console.error('Erro ao deletarPet:', error.message)
        throw error
    }
}