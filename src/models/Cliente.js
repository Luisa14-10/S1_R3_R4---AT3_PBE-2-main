export class Cliente {
    #nome;
    #cpf;
    #id;

    constructor(pNome, pCpf, pId) {
        this.nome = pNome;
        this.cpf = pCpf;
        this.#id = pId;
    }

    get nome() { return this.#nome; }
    get cpf() { return this.#cpf; }
    get id() { return this.#id; }

    set nome(value) {
        if (!value || value.length < 3) throw new Error("Nome inválido");
        this.#nome = value;
    }

    set cpf(value) {
        if (!value || value.length < 11) throw new Error("CPF inválido");
        this.#cpf = value;
    }

    static criar(dados) {
        return new Cliente(dados.nome, dados.cpf, null);
    }

    static editar(dados, id) {
        return new Cliente(dados.nome, dados.cpf, id);
    }
}