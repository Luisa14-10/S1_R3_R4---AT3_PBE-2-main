import { db } from "../configs/Database.js";

const clienteRepository = {
    criar: async (cliente, endereco) => {
        const [result] = await db.execute(
            "INSERT INTO clientes (Nome, Cpf) VALUES (?, ?)",
            [cliente.nome, cliente.cpf]
        );

        const clienteId = result.insertId;

        await db.execute(
            `INSERT INTO enderecos 
            (IdCliente, Cep, Logradouro, Bairro, Cidade, Estado) 
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                clienteId,
                cliente.cep,
                endereco.logradouro,
                endereco.bairro,
                endereco.localidade,
                endereco.uf
            ]
        );

        for (let tel of cliente.telefones) {
            await db.execute(
                "INSERT INTO telefones (IdCliente, Numero) VALUES (?, ?)",
                [clienteId, tel]
            );
        }

        return { clienteId };
    },

    selecionar: async () => {
        const [rows] = await db.execute("SELECT * FROM clientes");
        return rows;
    },

    atualizar: async (cliente, endereco, id) => {

    await db.execute(
        "UPDATE clientes SET Nome=?, Cpf=? WHERE Id=?",
        [cliente.nome, cliente.cpf, id]
    );

    await db.execute(
        `UPDATE enderecos 
         SET Cep=?, Logradouro=?, Bairro=?, Cidade=?, Estado=? 
         WHERE IdCliente=?`,
        [
            cliente.cep,
            endereco.logradouro,
            endereco.bairro,
            endereco.localidade,
            endereco.uf,
            id
        ]
    );

    await db.execute(
        "DELETE FROM telefones WHERE IdCliente=?",
        [id]
    );

    for (let tel of cliente.telefones) {
        await db.execute(
            "INSERT INTO telefones (IdCliente, Numero) VALUES (?, ?)",
            [id, tel]
        );
    }

    return { message: "Cliente atualizado" };
},

deletar: async (id) => {
    const [rows] = await db.execute(
        "DELETE FROM clientes WHERE Id=?",
        [id]
    );

    return rows;
}
};

export default clienteRepository;