import { Curso } from "./curso";

class CursoSubsequente extends Curso{

    //ATRIBUTOS DE INSTÂNCIA//
private _estagioObrigatorio: boolean = false;

    //GETTERS E SETTERS//
public get estagioObrigatorio(): boolean {
    return this._estagioObrigatorio;
}
public set estagioObrigatorio(value: boolean) {
    this._estagioObrigatorio = value;
}

    //CONSTRUTORES//
constructor(nome: string, cargaHoraria: number, estagioObrigatorio: boolean){
    super(nome, cargaHoraria)
    this.estagioObrigatorio = estagioObrigatorio;
}
}

export {CursoSubsequente}