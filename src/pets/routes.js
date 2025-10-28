import express from 'express'
import { getPet } from './get.js'
import { createPet } from './post.js';
import { updatePet } from "./put.js"
import { deletePet } from './delete.js';
import { pesqPorNome, pesqPorEspecie, pesqPorIdade, pesqPorStatus } from './pesquisa.js'
import { middleWare } from '../middleware/authentication.js';

const routesPet  = express.Router();

routesPet.get('/pet', middleWare, async (req, res) => {
    const Pets = await getPet()
    if(Pets) {
        return res.status(200).send(Pets)
    } else {
        return res.status(404).send({ message: 'não têm Pets registrados' })
    }
});

routesPet.post('/pet', middleWare, async (req, res) => {
    const { nome, especie, idade, status } = req.body
    const newPet = await createPet(nome, especie, idade, status)
    if(!newPet) {
        return res.status(400).send("Pet inválido!")
    }
    return res.status(201).send({ message: 'Pet criado com sucesso', pet: newPet })
});

routesPet.put('/pet/:id', middleWare, async (req, res) => {
    const { id } = req.params
    const { idade,status } = req.body
    const updatedPet = await updatePet(id, idade, status)
    if(updatedPet) {
        return res.status(200).send({ message: 'Pet atualizado com sucesso', pet: updatedPet })
    } else {
        return res.status(404).send({ message: 'Pet não encontrado ou inválido' })
    }
});

routesPet.delete('/pet/:id', middleWare, async (req, res) => {
    const { id } = req.params
    const deletedPet = deletePet(id)
    if(deletedPet) {
        return res.status(200).send({ message:'Pet deletado com sucesso', pet: deletedPet })
    } else {
        return res.status(404).send({ message: 'Pet não encontrado' })
    }
});

routesPet.get('/pet/search', middleWare, async (req, res) => {
    const { nome, especie, idade, status } = req.query
    let searchPet 
    if(nome) {
       searchPet = await pesqPorNome(nome)
    } else if(especie) {
        searchPet = await pesqPorEspecie(especie)
    } else if(idade) {
        searchPet = await pesqPorIdade(idade)
    }else if(status) {
        searchPet = await pesqPorStatus(status)
    }
    if(searchPet) {
        return res.status(200).send(searchPet)
    } else {
        return res.status(404).send({ message: 'Pet não encontrado' })
    }
})

export {routesPet}