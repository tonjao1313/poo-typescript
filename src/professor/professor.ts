import { Campus } from "../campus/campus";
import { Endereco } from "../endereco/endereco";
import { Pessoa } from "../pessoa/pessoa";
import { Projeto } from "../projeto/projeto";

class Professor extends Pessoa implements Projeto {

    //ATRIBUTOS DE INSTÂNCIA//
    private _salario: number = 0;
    private _campus: Campus;

    public get salario(): number {
        return this._salario;
    }
    public set salario(value: number) {
        this._salario = value;
    }
    get campus(): Campus {
        return this._campus;
    }
    set campus(campus: Campus) {
        this._campus = campus;
    }

    //MÉTODO CONSTRUTOR//
    constructor(nome: string, sobrenome: string, idade: number,
        brasileiro: boolean, endereco: Endereco[], sexo: string, CPF: string, salario: number) {
        super(nome, sobrenome, sexo, CPF, idade, brasileiro, endereco);
        this.matricula = this.gerarMatricula();
        this.salario = salario;
        this._campus = this.campus;
    }

    //SUBMISSÃO DE PROJETO E PESQUISA//
    submeterProjetoPesquisa(): void {
        console.log("Isso é uma submissão de projeto de pesquisa de professor.");
    }
    submeterProjetoExtensao(): void {
        console.log("Isso é uma submissão de projeto de extensão de professor.");
    }

    //MÉTODO GERAR MATRÍCULA (8 DÍGITOS RANDOM)//
    gerarMatricula(): number {
        return Math.floor(Math.random() * (99999999 - 10000000 + 1) + 10000000);
    }

}

export { Professor }

