"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Pessoa {
    exibirNomeCompleto() {
        return (`O nome completo é: ${this.nome} ${this.sobrenome}`);
    }
    recuperarEndereco(posicao) {
        return this.enderecos[posicao];
    }
    constructor(nome, sobrenome, idade, brasileiro, enderecos) {
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.idade = idade;
        this.brasileiro = brasileiro;
        this.enderecos = enderecos;
    }
}
const antonio = new Pessoa("Antonio", "Fontes", 21, true, ['Rua A']);
console.log(antonio);
//# sourceMappingURL=teste2.js.map