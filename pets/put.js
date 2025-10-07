import { Pet } from "./schema.js"

export const updatePet = async (id, nome, especie, idade, status) => {
    try {
        const updatedPet = await Pet.findByIdAndUpdate(
            id,
            { nome, especie, idade, status },
            { new:true, runValidators:true }
        )
        return updatedPet
    } catch (error) {
        console.error('Erro ao atualizar Pet:', error.message)
        throw error
    }
}