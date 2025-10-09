import { Pet } from "./schema.js";

function escapeRegex(text) {
    return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
}

export const pesqPorNome = async (nome) => {
    try {
      const safeNome = escapeRegex(nome);
      console.log(safeNome)
      console.log(nome)
      return await Pet.find({ Nome: { $regex: safeNome, $options: "i" } }).exec();
    } catch (error) {
      console.error('Erro ao pesquisar Pet', error.message);
      throw error;
    }
}

export const pesqPorEspecie = async (especie) => {
    try {

      const safeEspecie = escapeRegex(especie);
      return await Pet.find({ especie: { $regex: safeEspecie, $options: "i" } }).exec();
    } catch (error) {
      console.error('Erro ao pesquisar Pet', error.message);
      throw error;
    }
}

export const pesqPorIdade = async (idade) => {
    try {

      return await Pet.find({ idade: idade }).exec();
    } catch (error) {
      console.error('Erro ao pesquisar Pet', error.message);
      throw error;
    }
}

export const pesqPorStatus = async (status) => {
    try {
      
      const safeStatus = escapeRegex(status);
      return await Pet.find({ status: { $regex: safeStatus, $options: "i" } }).exec();
    } catch (error) {
      console.error('Erro ao pesquisar Pet', error.message);
      throw error;
    }
}