"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Professor = void 0;
const pessoa_1 = require("./pessoa");
class Professor extends pessoa_1.Pessoa {
    get salario() {
        return this._salario;
    }
    set salario(value) {
        this._salario = value;
    }
    //MÉTODO CONSTRUTOR//
    constructor(nome, sobrenome, idade, brasileiro, endereco, sexo, CPF, salario) {
        super(nome, sobrenome, sexo, CPF, idade, brasileiro, endereco);
        //ATRIBUTOS DE INSTÂNCIA//
        this._salario = 0;
        this.matricula = this.gerarMatricula();
        this.salario = salario;
    }
    submeterProjetoPesquisa() {
        console.log("Isso é uma submissão de projeto de pesquisa de professor.");
    }
    submeterProjetoExtensao() {
        console.log("Isso é uma submissão de projeto de extensão de professor.");
    }
    gerarMatricula() {
        return Math.floor(Math.random() * (99999999 - 10000000 + 1) + 10000000);
    }
}
exports.Professor = Professor;
//# sourceMappingURL=professor.js.map