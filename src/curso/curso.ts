abstract class Curso{

        //ATRIBUTOS DE INSTÂNCIA//
    private _nome: string = '';
    private _cargaHoraria: number = 0;
    
        //GETTERS E SETTERS
    public get nome(): string {
      return this._nome;
    }
    public set nome(value: string) {
      this._nome = value;
    }

    public get cargaHoraria(): number {
      return this._cargaHoraria;
    }
    public set cargaHoraria(value: number) {
      this._cargaHoraria = value;
    }

        //CONSTRUTORES//
    constructor(nome: string, cargaHoraria: number){
        this.nome = nome;
        this.cargaHoraria = cargaHoraria;
    }

}
export {Curso};