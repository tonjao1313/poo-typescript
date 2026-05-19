import { Endereco } from "./endereco/endereco";
import { CursoIntegrado } from "./curso/curso-integrado";
import { CursoSubsequente } from "./curso/curso-subsequente";
import { Aluno, SituacaoAluno } from "./aluno/aluno";
import { Professor } from "./professor/professor";
import { Campus } from "./campus/campus";
import { Bibliotecario } from "./tecnico-administrativo/bibliotecario";
import { Psicologo } from "./tecnico-administrativo/psicologo";
import { Pessoa } from "./pessoa/pessoa";

// ENDEREÇO
const enderecoCampus = new Endereco(
  "49390-000",
  "Centro",
  "Rua Olavo Alves dos Santos",
  40,
  "Salgado",
  "Sergipe"
);

// CURSOS
const ads = new CursoSubsequente(
  "Análise e Desenvolvimento de Sistemas",
  3000,
  true
);

const redes = new CursoIntegrado(
  "Redes de Computadores",
  3200,
  true
);

// ALUNOS
const aluno1 = new Aluno(
  "João",
  " Alves",
  "M",
  "078.555.015-12",
  19,
  true,
  [enderecoCampus],
  [ads, redes],
  SituacaoAluno.ATIVO
);

const aluno2 = new Aluno(
  "Julia",
  "Rabelo",
  "F",
  "076.543.115-21",
  23,
  true,
  [enderecoCampus],
  [ads],
  SituacaoAluno.ATIVO
);

//TEC. ADMINISTRATIVOS

const bibliotecario01 = new Bibliotecario (
  "Givaldo", "Santana",
  "M",
  "345.678.904-45",
  true,
  23,
  [enderecoCampus],
  155
)

const psicologo01 = new Psicologo (
  "Erundina", "Souza",
  "F",
  "558.478.166-53",
  true,
  67,
  [enderecoCampus],
  908
);


// PROFESSOR
const professor1 = new Professor(
  "Carlos",
  "Brandão",
  47,
  true,
 [enderecoCampus],
 "M",
 "334.657.897-12",
  12550.00
);


// CAMPUS
const campusLagarto = new Campus(
  "IFS Lagarto",
  enderecoCampus,
  [aluno1, aluno2],
  [professor1],
  [ads, redes],
  [bibliotecario01,psicologo01]
);

professor1.campus = campusLagarto;


// TESTES
console.log(campusLagarto.nome);
console.log(enderecoCampus);
console.log();

console.log("Cursos Ofertados: "+
  campusLagarto.cursosOfertados.map(
    curso => curso.nome
  )
);

console.log( "Alunos: "+
  campusLagarto.alunos.map(
    aluno => aluno.exibirNomeCompleto()
  )
);
console.log(" Número de Matrícula de João Alves: "+ aluno1.matricula);
aluno1.submeterProjetoPesquisa();
console.log(" Número de Matrícula de Julia Rabelo: "+ aluno2.matricula);
aluno2.submeterProjetoExtensao();


console.log("\n --------------------//--------//-----------------------\n");

console.log("Professores: "+
  campusLagarto.professores.map(
    professor => professor.exibirNomeCompleto()
  )
);
console.log("Número de Matrícula de Carlos Brandão: "+ professor1.matricula);
professor1.submeterProjetoPesquisa();
professor1.submeterProjetoExtensao();

console.log("\n --------------------//--------//-----------------------\n");

console.log("Bibliotecário: "+ bibliotecario01.exibirNomeCompleto());
console.log("Número de Matrícula de Givaldo Santana: "+ bibliotecario01.matricula);

console.log("\n Psicólogo: "+ psicologo01.exibirNomeCompleto());
console.log("Número de Matrícula de Erundina Souza: "+ psicologo01.matricula);

console.log("--------------------//--------//-----------------------");
console.log(campusLagarto.quantidadeAlunos);
console.log(Pessoa.getQuantidadePessoas());
