"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pessoa = void 0;
class Pessoa {
    //MÉTODOS GETS E SETS//
    get matricula() {
        return this._matricula;
    }
    set matricula(valor) {
        this._matricula = valor;
    }
    get nome() {
        return this.nome;
    }
    set nome(valor) {
        this._nome = valor;
    }
    get sobrenome() {
        return this._sobrenome;
    }
    set sobrenome(valor) {
        this._sobrenome = valor;
    }
    get sexo() {
        return this._sexo;
    }
    set sexo(valor) {
        this._sexo = valor;
    }
    get CPF() {
        return this._CPF;
    }
    set CPF(valor) {
        let padraoCPF = /^[0-9]{3}\.[0-9]{3}\.[0-9]{3}\-[0-9]{2}$/; // Associação Comportamental
        if (padraoCPF.test(valor)) {
            this._CPF = valor;
        }
        else {
            throw Error("CPF Inválido");
        }
    }
    get idade() {
        return this._idade;
    }
    set idade(valor) {
        this._idade = valor;
    }
    get brasileiro() {
        return this._brasileiro;
    }
    set brasileiro(valor) {
        this._brasileiro = valor;
    }
    get endereco() {
        return this._enderecos;
    }
    set enderecos(valor) {
        this._enderecos = valor;
    }
    //MÉTODOS CONSTRUTORES//
    constructor(nome, sobrenome, sexo, CPF, idade, brasileiro, Endereco) {
        //ATRIBUTOS DE INSTÂNCIA//
        this._matricula = 0;
        this._nome = '';
        this._sobrenome = '';
        this._idade = 0;
        this._sexo = '';
        this._CPF = '';
        this._brasileiro = true;
        this._enderecos = [];
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.sexo = sexo;
        this.CPF = CPF;
        this.idade = idade;
        this.brasileiro = brasileiro;
        this.enderecos = Endereco;
        Pessoa.quantidadePessoas++;
    }
    //MÉTODOS DE INSTÂNCIA//
    exibirNomeCompleto() {
        return (`O nome completo é: ${this.nome} ${this.sobrenome}`);
    }
    recuperarEndereco(posicao) {
        return this.enderecos[posicao];
    }
    static getQuantidadePessoas() {
        return Pessoa.quantidadePessoas;
    }
}
exports.Pessoa = Pessoa;
//ATRIBUTOS ESTÁTICOS//
Pessoa.quantidadePessoas = 0;
//# sourceMappingURL=pessoa.js.map