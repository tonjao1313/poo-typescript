import { Endereco } from "./endereco";
import { Pessoa } from "./pessoa";
import { Projeto } from "./projeto";
declare class Aluno extends Pessoa implements Projeto {
    private _curso;
    private _situacao;
    get curso(): string;
    set curso(value: string);
    get situacao(): SituacaoAluno;
    set situacao(value: SituacaoAluno);
    constructor(nome: string, sobrenome: string, sexo: string, CPF: string, idade: number, brasileiro: boolean, endereco: Endereco[], curso: string, situacao: SituacaoAluno);
    submeterProjetoPesquisa(): void;
    submeterProjetoExtensao(): void;
    gerarMatricula(): number;
}
declare enum SituacaoAluno {
    ATIVO = "Ativo",
    MATRICULADO = "Matriculado",
    TRANCADO = "Trancado",
    CONCLUIDO = "Conclu\u00EDdo",
    CANCELADO = "Cancelado",
    FORMANDO = "Formando"
}
export { Aluno, SituacaoAluno };
//# sourceMappingURL=aluno.d.ts.map