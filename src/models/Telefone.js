export class Telefone {
    
    #numero;

    constructor( numero) {
       
        this.#numero = numero;
    }

 
    get numero() { return this.#numero; }

  

    set numero(value) {
        if (!value || value.length < 10) {
            throw new Error("Telefone inválido");
        }
        this.#numero = value;
    }

    static criar(lista) {
        return lista.map(num => new Telefone(num));
    }
}