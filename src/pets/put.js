import { Pet } from "./schema.js"

export const updatePet = async (id, idade, status ) => {
    try {
        const updatedPet = await Pet.findByIdAndUpdate(
            id,
            { idade, status  },
            { new:true, runValidators:true }
        )
        return updatedPet
    } catch (error) {
        console.error('Erro ao atualizar Pet:', error.message)
        throw error
    }
}