class Endereco {

    // Atributos de Instância
    private _CEP: string = '';
    private _Bairro: string = '';
    private _Rua: string = '';
    private _Numero: number = 0;
    private _Cidade: string = '';
    private _Estado: string = '';

    // Getters e Setters
    public get CEP(): string {
        return this._CEP;
    }
    public set CEP(value: string) {
        this._CEP = value;
    }
    public get Bairro(): string {
        return this._Bairro;
    }
    public set Bairro(value: string) {
        this._Bairro = value;
    }
    public get Rua(): string {
        return this._Rua;
    }
    public set Rua(value: string) {
        this._Rua = value;
    }
    public get Numero(): number {
        return this._Numero;
    }
    public set Numero(value: number) {
        this._Numero = value;
    }
    public get Cidade(): string {
        return this._Cidade;
    }
    public set Cidade(value: string) {
        this._Cidade = value;
    }
    public get Estado(): string {
        return this._Estado;
    }
    public set Estado(value: string) {
        this._Estado = value;
    }

    // Construtor
    constructor(
        CEP: string,
        Bairro: string,
        Rua: string,
        Numero: number,
        Cidade: string,
        Estado: string
    ) {
        this.CEP = CEP;
        this.Bairro = Bairro;
        this.Rua = Rua;
        this.Numero = Numero;
        this.Cidade = Cidade;
        this.Estado = Estado;
    }

}

export { Endereco }