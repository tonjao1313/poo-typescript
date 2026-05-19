"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pessoa_1 = require("./pessoa");
const aluno_1 = require("./aluno");
const professor_1 = require("./professor");
const endereco_1 = require("./endereco");
const endereco01 = new endereco_1.Endereco("49390-000", "Centro", "Tv. José H dos Santos", 40, "Salgado", "Sergipe");
const endereco02 = new endereco_1.Endereco("49000-000", "Estação", "Rua José Elias Santos", 177, "Jabaquara", "Acre");
const felipe = new aluno_1.Aluno("Felipe", "José", "Masculino", "145.876.923-08", 45, true, [endereco01], "Informática", aluno_1.SituacaoAluno.FORMANDO);
const luis = new professor_1.Professor("Luis", "Antonio", 42, false, [endereco02], "Masculino", "553.765.990-12", 30000);
console.log(felipe);
console.log(luis);
console.log("-------------------------------------------------");
console.log(pessoa_1.Pessoa.getQuantidadePessoas());
//# sourceMappingURL=index.js.map