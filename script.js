const alunos = [
  { nome: 'João', nota: 8 },
  { nome: 'Maria', nota: 5 },
  { nome: 'Pedro', nota: 7 },
  { nome: 'Ana', nota: 9 },
  { nome: 'Carlos', nota: 4 },
  { nome: 'Sofia', nota: 6 }
];

function alunosAprovados(alunos) {
  return alunos.filter(aluno => aluno.nota >= 6);
}

const aprovados = alunosAprovados(alunos);
console.log(aprovados);