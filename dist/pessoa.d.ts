import { Endereco } from "./endereco";
declare abstract class Pessoa {
    protected _matricula: number;
    _nome: string;
    _sobrenome: string;
    _idade: number;
    _sexo: string;
    private _CPF;
    _brasileiro: boolean;
    _enderecos: Endereco[];
    private static quantidadePessoas;
    get matricula(): number;
    protected set matricula(valor: number);
    get nome(): string;
    set nome(valor: string);
    get sobrenome(): string;
    set sobrenome(valor: string);
    get sexo(): string;
    set sexo(valor: string);
    get CPF(): string;
    set CPF(valor: string);
    get idade(): number;
    set idade(valor: number);
    get brasileiro(): boolean;
    set brasileiro(valor: boolean);
    get endereco(): Endereco[];
    set enderecos(valor: Endereco[]);
    constructor(nome: string, sobrenome: string, sexo: string, CPF: string, idade: number, brasileiro: boolean, Endereco: Endereco[]);
    exibirNomeCompleto(): string;
    recuperarEndereco(posicao: number): Endereco;
    static getQuantidadePessoas(): number;
    protected abstract gerarMatricula(): number;
}
export { Pessoa };
//# sourceMappingURL=pessoa.d.ts.map