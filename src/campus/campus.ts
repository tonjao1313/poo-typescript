import { Endereco } from "../endereco/endereco";
import { Aluno } from "../aluno/aluno";
import { Professor } from "../professor/professor";
import { Curso } from "../curso/curso";
import { TecnicoAdministrativo } from "../tecnico-administrativo/tecnico-administrativo";



export class Campus {

    //ATRIBUTOS DE INSTÂNCIA//
  private _nome: string;
  private _endereco: Endereco;
private _tecnicosAdministrativos: TecnicoAdministrativo[];
  private _alunos: Aluno[];
  private _professores: Professor[];
  private _cursosOfertados: Curso[];

    //CONSTRUTORES//
  constructor(
    nome: string,
    endereco: Endereco,
    alunos: Aluno[],
    professores: Professor[],
    cursosOfertados: Curso[],
    tecnicosAdministrativos: TecnicoAdministrativo[]
  ) {
    this._nome = nome;
    this._endereco = endereco;
    this._alunos = alunos;
    this._professores = professores;
    this._cursosOfertados = cursosOfertados;
    this._tecnicosAdministrativos = tecnicosAdministrativos;
  }

    //GETTERS E SETTERS//
  get nome(): string {
    return this._nome;
  }

  set nome(nome: string) {
    this._nome = nome;
  }

  get endereco(): Endereco {
    return this._endereco;
  }

  set endereco(endereco: Endereco) {
    this._endereco = endereco;
  }

  get alunos(): Aluno[] {
    return this._alunos;
  }

  set alunos(alunos: Aluno[]) {
    this._alunos = alunos;
  }

  get professores(): Professor[] {
    return this._professores;
  }

  set professores(professores: Professor[]) {
    this._professores = professores;
  }

  get cursosOfertados(): Curso[] {
    return this._cursosOfertados;
  }

  set cursosOfertados(cursos: Curso[]) {
    this._cursosOfertados = cursos;
  }

  get tecnicosAdministrativos(): TecnicoAdministrativo[] {
    return this._tecnicosAdministrativos;
  }

  set tecnicosAdministrativos(tecnicos: TecnicoAdministrativo[]) {
    this._tecnicosAdministrativos = tecnicos;
  }

    //CONTAR ALUNOS//
 get quantidadeAlunos(): number {
    return this._alunos.length;
 }
}