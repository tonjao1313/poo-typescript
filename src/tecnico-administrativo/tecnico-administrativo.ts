import { Endereco } from "../endereco/endereco";
import { Pessoa } from "../pessoa/pessoa";

abstract class TecnicoAdministrativo extends Pessoa {

constructor(
    nome: string,
    sobrenome: string,
    sexo: string,
    CPF: string,
    brasileiro: boolean,
    idade: number,
    endereco: Endereco[]
) {
    super(nome, sobrenome, sexo, CPF, idade, brasileiro, endereco);
    
  }
    
}
export{TecnicoAdministrativo}