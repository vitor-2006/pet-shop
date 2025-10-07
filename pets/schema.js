import mongoose from "mongoose";

const PetSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    },
    especie: {
        type: String,
        required: true
    },
    idade: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        required: true
    }
})
export const Pet = mongoose.model('pet', PetSchema)