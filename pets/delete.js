import { Pet } from "./schema.js"

export const deletePet = async (id) => {
    try {
        return await Pet.findByIdAndDelete(id)
    } catch (error) {
        console.error('Erro ao deletar Pet:', error.message)
        throw error
    }
}
