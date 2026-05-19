"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SituacaoAluno = exports.Aluno = void 0;
const pessoa_1 = require("./pessoa");
class Aluno extends pessoa_1.Pessoa {
    //GETTERS E SETTERS 
    get curso() {
        return this._curso;
    }
    set curso(value) {
        this._curso = value;
    }
    get situacao() {
        return this._situacao;
    }
    set situacao(value) {
        this._situacao = value;
    }
    //MÉTODO CONSTRUTOR//
    constructor(nome, sobrenome, sexo, CPF, idade, brasileiro, endereco, curso, situacao) {
        super(nome, sobrenome, sexo, CPF, idade, brasileiro, endereco);
        //ATRIBUTOS DE INSTÂNCIA//
        this._curso = '';
        this._situacao = SituacaoAluno.ATIVO;
        this.matricula = this.gerarMatricula();
        this.curso = curso;
        this.situacao = situacao;
    }
    submeterProjetoPesquisa() {
        console.log("Isso é uma submissão de projeto de pesquisa de aluno.");
    }
    submeterProjetoExtensao() {
        console.log("Isso é uma submissão de projeto de extensão de aluno.");
    }
    // O Método gerarMatricula() é uma sobrescrita (Override)
    // A implementação do desse método sobrescreve o método abstrato definido na Classe Pessoa
    // Associação comportamental - Dependência da Classe Aluno com as Classes Date e Math 
    gerarMatricula() {
        let ano = new Date().getFullYear();
        let numero = Math.floor(Math.random() * (9999 - 1000 + 1) + 1000);
        return Number(`${ano}${numero}`);
    }
}
exports.Aluno = Aluno;
var SituacaoAluno;
(function (SituacaoAluno) {
    SituacaoAluno["ATIVO"] = "Ativo";
    SituacaoAluno["MATRICULADO"] = "Matriculado";
    SituacaoAluno["TRANCADO"] = "Trancado";
    SituacaoAluno["CONCLUIDO"] = "Conclu\u00EDdo";
    SituacaoAluno["CANCELADO"] = "Cancelado";
    SituacaoAluno["FORMANDO"] = "Formando";
})(SituacaoAluno || (exports.SituacaoAluno = SituacaoAluno = {}));
//# sourceMappingURL=aluno.js.map