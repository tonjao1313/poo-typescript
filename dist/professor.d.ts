import { Endereco } from "./endereco";
import { Pessoa } from "./pessoa";
import { Projeto } from "./projeto";
declare class Professor extends Pessoa implements Projeto {
    private _salario;
    get salario(): number;
    set salario(value: number);
    constructor(nome: string, sobrenome: string, idade: number, brasileiro: boolean, endereco: Endereco[], sexo: string, CPF: string, salario: number);
    submeterProjetoPesquisa(): void;
    submeterProjetoExtensao(): void;
    gerarMatricula(): number;
}
export { Professor };
//# sourceMappingURL=professor.d.ts.map