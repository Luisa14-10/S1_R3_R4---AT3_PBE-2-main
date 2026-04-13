import { Cliente } from "../models/Cliente.js";
import { Endereco } from "../models/Endereco.js";
import { Telefone } from "../models/Telefone.js";

import clienteRepository from "../repositories/clienteRepository.js";
import { buscarEnderecoPorCep } from "../services/viaCepService.js";

const clienteController = {

    criar: async (req, res) => {
        try {
            const { nome, cpf, cep, telefones } = req.body;

            const cliente = Cliente.criar({ nome, cpf });

            const dadosEndereco = await buscarEnderecoPorCep(cep);

            const endereco = Endereco.criar({
                cep,
                logradouro: dadosEndereco.logradouro,
                bairro: dadosEndereco.bairro,
                cidade: dadosEndereco.localidade,
                estado: dadosEndereco.uf
            });

            const listaTelefones = Telefone.criar(telefones);

            const result = await clienteRepository.criar(
                cliente,
                listaTelefones,
                endereco
            );

            res.status(201).json({ result });

        } catch (error) {
            console.error(error)
            res.status(500).json({ message: error.message });
        }
    },


    atualizar: async (req, res) => {
        try {
            const id = Number(req.query.id);
            const { nome, cpf, cep, telefones } = req.body;

            const cliente = Cliente.editar({ nome, cpf }, id);

            const dadosEndereco = await buscarEnderecoPorCep(cep);

            const endereco = Endereco.criar({
                cep,
                logradouro: dadosEndereco.logradouro,
                bairro: dadosEndereco.bairro,
                cidade: dadosEndereco.localidade,
                estado: dadosEndereco.uf
            });

            const listaTelefones = Telefone.criar(telefones);
            console.log(cliente,
                listaTelefones,
                endereco,
                id);
            const result = await clienteRepository.atualizar(
                cliente,
                listaTelefones,
                endereco,
                id
            );

            res.status(200).json({ result });

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },


    deletar: async (req, res) => {
        try {
            const id = Number(req.params.id);

            const result = await clienteRepository.deletar(id);

            res.status(200).json({ result });

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },


    selecionar: async (req, res) => {
        try {
            const result = await clienteRepository.selecionar();

            res.status(200).json({ result });

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
};

export default clienteController;