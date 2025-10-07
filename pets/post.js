import { Pet } from "./schema.js"

export const createPet = async (nome, especie, idade, status) => {
    try {
        const newPet = new Pet({ nome, especie, idade, status })
        return await newPet.save()
    } catch (error) {
        console.error('Erro ao criar Pet', error.message)
        throw error
    }
}