import { Endereco } from "../endereco/endereco";
import { TecnicoAdministrativo } from "./tecnico-administrativo";
class Psicologo extends TecnicoAdministrativo {
  private _crp: number;

  constructor(
    nome: string,
    sobrenome: string,
    sexo: string,
    CPF: string,
    brasileiro: boolean,
    idade: number,
    endereco: Endereco[],
    crp: number
  ) {
     super(nome, sobrenome, sexo, CPF, brasileiro, idade, endereco);
    this._crp = crp;
    this.matricula = this.gerarMatricula();
  }

  get crp(): number {
    return this._crp;
  }

  set crp(crp: number) {
    this._crp = crp;
  }
   gerarMatricula(): number {
    return Math.floor(Math.random() * (9999 - 1000 + 1) + 1000);
  }
}
export{Psicologo}