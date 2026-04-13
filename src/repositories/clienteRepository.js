import { db } from "../configs/Database.js";

const clienteRepository = {

    criar: async (cliente, telefones, endereco) => {
        console.log(cliente.nome, cliente.cpf);
        console.log(telefones[0].numero);
        console.log(endereco.cep,
            endereco.logradouro,
            endereco.bairro,
            endereco.cidade,
            endereco.estado);


        const conn = await db.getConnection();

        try {
            await conn.beginTransaction();

            const sqlCli = 'INSERT INTO clientes(Nome, CPF) VALUES (?,?);';
            const valuesCli = [cliente.nome, cliente.cpf];
            const [rowsCli] = await conn.execute(sqlCli, valuesCli);

            telefones.forEach(async (tel) => {
                const sqlTel = 'INSERT INTO telefones(ClienteId, NumeroTel) VALUES (?,?);';
                const valuesTel = [rowsCli.insertId, tel.numero];
                await conn.execute(sqlTel, valuesTel);
            });

            const sqlEnd = `
                INSERT INTO enderecos
                (ClienteId, CEP, Logradouro, Bairro, Cidade, UF)
                VALUES (?, ?, ?, ?, ?, ?);
            `;
            const valuesEnd = [
                rowsCli.insertId,
                endereco.cep,
                endereco.logradouro,
                endereco.bairro,
                endereco.cidade,
                endereco.estado
            ];
            await conn.execute(sqlEnd, valuesEnd);

            await conn.commit();

            return { idCliente: rowsCli.insertId };

        } catch (error) {
            await conn.rollback();
            throw new Error(error.message);

        } finally {
            conn.release();
        }
    },

    atualizar: async (cliente, telefones, endereco, id) => {
        const conn = await db.getConnection();
        try {
            await conn.beginTransaction();

            await conn.execute('UPDATE clientes SET Nome = ?, CPF = ? WHERE Id = ?;', [cliente.nome, cliente.cpf, id]);

            // Lógica simplificada: Deleta telefones antigos e insere os novos
            await conn.execute('DELETE FROM telefones WHERE ClienteId = ?;', [id]);
            for (const tel of telefones) {
                await conn.execute('INSERT INTO telefones(ClienteId, NumeroTel) VALUES (?,?);', [id, tel.numero]);
            }

            const sqlEnd = `
                UPDATE enderecos 
                SET CEP = ?, Logradouro = ?, Bairro = ?, Cidade = ?, UF = ?
                WHERE ClienteId = ?;
            `;
            await conn.execute(sqlEnd, [endereco.cep, endereco.logradouro, endereco.bairro, endereco.cidade, endereco.estado, id]);

            await conn.commit();
            return { message: "Atualizado com sucesso" };
        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },

    deletar: async (id) => {
        const conn = await db.getConnection();

        try {
            await conn.beginTransaction();

            const sqlEnd = 'DELETE FROM enderecos WHERE ClienteId=?;';
            const valuesEnd = [id];
            const [rowsEnd] = await db.execute(sqlEnd, valuesEnd);

            const sqlTel = 'DELETE FROM telefones WHERE ClienteId=?;';
            const valuesTel = [id];
            const [rowsTel] = await db.execute(sqlTel, valuesTel);

            const sqlCli = 'DELETE FROM clientes WHERE Id=?;';
            const valuesCli = [id];
            const [rowsCli] = await db.execute(sqlCli, valuesCli);

            await conn.commit();

            return { idCliente: rowsCli.insertId };

        } catch (error) {
            await conn.rollback();
            throw new Error(error.message);

        } finally {
            conn.release();
        }
    },

    selecionar: async () => {
        const sql = 'SELECT * FROM clientes as c INNER JOIN telefones AS t ON c.Id = t.ClienteId INNER JOIN enderecos AS e ON c.id = e.ClienteId;';
        const [rows] = await db.execute(sql);
        return rows;
    }
};

export default clienteRepository;