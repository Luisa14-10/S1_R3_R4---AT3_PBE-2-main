export class Endereco {

    #cep;
    #logradouro;
    #bairro;
    #cidade;
    #estado;

    constructor(cep, logradouro, bairro, cidade, estado) {

        this.#cep = cep;
        this.#logradouro = logradouro;
        this.#bairro = bairro;
        this.#cidade = cidade;
        this.#estado = estado;
    }

    get cep() { return this.#cep; }
    get logradouro() { return this.#logradouro; }
    get bairro() { return this.#bairro; }
    get cidade() { return this.#cidade; }
    get estado() { return this.#estado; }


    set cep(value) {
        if (!value || value.length < 8) {
            throw new Error("CEP inválido");
        }
        this.#cep = value;
    }

    set logradouro(value) { this.#logradouro = value; }
    set bairro(value) { this.#bairro = value; }
    set cidade(value) { this.#cidade = value; }
    set estado(value) { this.#estado = value; }

    static criar(dados) {
        return new Endereco(

            dados.cep,
            dados.logradouro,
            dados.bairro,
            dados.cidade,
            dados.estado
        );
    }
}