import { Endereco } from "../endereco/endereco";
import { TecnicoAdministrativo } from "./tecnico-administrativo";

class Bibliotecario extends TecnicoAdministrativo {

  //ATRIBUTOS DE INSTÂNCIA//
  private _crb: number;

  //CONSTRUTOR//
  constructor(
    nome: string,
    sobrenome: string,
    sexo: string,
    CPF: string,
    brasileiro: boolean,
    idade: number,
    endereco: Endereco[],
    crb: number
  ) {
    super(nome, sobrenome, sexo, CPF, brasileiro, idade, endereco);
    this._crb = crb;
    this.matricula = this.gerarMatricula();
  }

  //GETTERS E SETTERS
  get crb(): number {
    return this._crb;
  }

  set crb(crb: number) {
    this._crb = crb;
  }

  //MÉTODO GERAR MATRÍCULA (4 DÍGITOS RANDOM)//
  gerarMatricula(): number {
    return Math.floor(Math.random() * (9999 - 1000 + 1) + 1000);
  }
}

export{Bibliotecario}