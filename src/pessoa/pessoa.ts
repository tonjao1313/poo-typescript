import { Endereco } from "../endereco/endereco";


abstract class Pessoa {

    //ATRIBUTOS DE INSTÂNCIA//
    protected _matricula: number = 0;
    public _nome: string = '';
    public _sobrenome: string = '';
    public _idade: number = 0;
    public _sexo: string = '';
    private _CPF: string = '';
    public _brasileiro: boolean = true;
    public _enderecos: Endereco[] = []; // Associação Estrutural - Agregação - A partir do atributo

    //ATRIBUTOS ESTÁTICOS//
    private static quantidadePessoas: number = 0;


    //MÉTODOS GETS E SETS//
    public get matricula(): number {
        return this._matricula;
    }

    protected set matricula(valor: number) {
        this._matricula = valor;
    }


    public get nome(): string {
        return this._nome;
    }

    public set nome(valor: string) {
        this._nome = valor;
    }


    public get sobrenome(): string {
        return this._sobrenome;
    }

    public set sobrenome(valor: string) {
        this._sobrenome = valor;
    }


    public get sexo(): string {
        return this._sexo;
    }

    public set sexo(valor: string) {
        this._sexo = valor;
    }


    public get CPF(): string {
        return this._CPF;
    }

    public set CPF(valor: string) {
        let padraoCPF: RegExp = /^[0-9]{3}\.[0-9]{3}\.[0-9]{3}\-[0-9]{2}$/; // Associação Comportamental
        if (padraoCPF.test(valor)) {
            this._CPF = valor
        } else {
            throw Error("CPF Inválido");
        }
    }


    public get idade(): number {
        return this._idade;
    }

    public set idade(valor: number) {
        this._idade = valor;
    }

    public get brasileiro(): boolean {
        return this._brasileiro;
    }

    public set brasileiro(valor: boolean) {
        this._brasileiro = valor;
    }


    public get endereco(): Endereco[] {
        return this._enderecos;
    }

    public set enderecos(valor: Endereco[]) {
        this._enderecos = valor;
    }


    //MÉTODOS CONSTRUTORES//
    constructor(nome: string, sobrenome: string, sexo: string, CPF: string, idade: number, brasileiro: boolean, Endereco: Endereco[]) {
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.sexo = sexo;
        this.CPF = CPF;
        this.idade = idade;
        this.brasileiro = brasileiro;
        this.enderecos = Endereco;
        Pessoa.quantidadePessoas++;

    }

    //MÉTODOS DE INSTÂNCIA//
    exibirNomeCompleto(): string {
        return (` ${this.nome} ${this.sobrenome}`);
    }

    recuperarEndereco(posicao: number): Endereco {
        return this.enderecos[posicao]!;
    }

    static getQuantidadePessoas(): number {
        return Pessoa.quantidadePessoas;
    }

    //MÉTODOS ABSTRATOS//
    //Método Abstrato - Sem implementação    
    //Usado para garantir que as classes que herdem de Pessoa possuam implementação do gerarMatricula
    //Assim é possível que cada classe herde de Pessoa implemente sua forma específica de gerar matrícula (Polimorfismo)

    protected abstract gerarMatricula(): number;

}

export { Pessoa }