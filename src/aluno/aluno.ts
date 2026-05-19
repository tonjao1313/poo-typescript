import { Curso } from "../curso/curso";
import { Endereco } from "../endereco/endereco";
import { Pessoa } from "../pessoa/pessoa";
import { Projeto } from "../projeto/projeto";

class Aluno extends Pessoa implements Projeto {

    //ATRIBUTOS DE INSTÂNCIA//

    private _cursos: Curso[] = [];
    private _situacao: SituacaoAluno = SituacaoAluno.ATIVO;


    //GETTERS E SETTERS 

    public get cursos(): Curso[] {
        return this._cursos;
    }
    public set cursos(cursos: Curso[]) {
        this._cursos = cursos;
    }

    public get situacao(): SituacaoAluno {
        return this._situacao;
    }
    public set situacao(value: SituacaoAluno) {
        this._situacao = value;
    }



    //MÉTODO CONSTRUTOR//
    constructor(nome: string, sobrenome: string, sexo: string, CPF: string, idade: number,
        brasileiro: boolean, endereco: Endereco[], cursos: Curso[], situacao: SituacaoAluno) {
        super(nome, sobrenome, sexo, CPF, idade, brasileiro, endereco)
        this.matricula = this.gerarMatricula();
        this.cursos = cursos;
        this.situacao = situacao;
    }
    submeterProjetoPesquisa(): void {
        console.log("Isso é uma submissão de projeto de pesquisa de aluno.");
    }
    submeterProjetoExtensao(): void {
        console.log("Isso é uma submissão de projeto de extensão de aluno.");
    }

    // O Método gerarMatricula() é uma sobrescrita (Override)
    // A implementação do desse método sobrescreve o método abstrato definido na Classe Pessoa
    // Associação comportamental - Dependência da Classe Aluno com as Classes Date e Math 
    gerarMatricula(): number {
        let ano: number = new Date().getFullYear();
        let numero: number = Math.floor(Math.random() * (9999 - 1000 + 1) + 1000);
        return Number(`${ano}${numero}`);
    }
}

enum SituacaoAluno {
    ATIVO = 'Ativo',
    MATRICULADO = 'Matriculado',
    TRANCADO = 'Trancado',
    CONCLUIDO = 'Concluído',
    CANCELADO = 'Cancelado',
    FORMANDO = 'Formando'
}

export { Aluno, SituacaoAluno }