// primeiro, criar uma lista vazia para armazenar os alunos
let listaAlunos = [];

// função para cadastrar a nota de um aluno
function cadastrarNota() {
    const nome = document.getElementById('nome').value;
    const nota = parseFloat(document.getElementById('nota').value);

    // caso o usuario deixe de digitar algo
      if (nome === "" || isNaN(nota)) {
        alert("Por favor, preencha nome e nota corretamente.");
        return;
    }

    // cria um objeto aluno porque é mais organizado
    const aluno = {
        nome: nome,
        nota: nota
    };

    // adiciona o aluno à lista
    listaAlunos.push(aluno);

    filtrarAlunos(listaAlunos); // mostra todos os alunos cadastrados
}

// função para fazer a comparação de notas, quem foi aprovado e quem nao foi (fazemos isso para evitar repetição de código)
function filtrarAlunos(lista) {
    const listaHTML = document.getElementById("lista");
    listaHTML.innerHTML = ''; // limpa a lista antes de adicionar novos elementos
    lista.forEach(alunos => {

        let paragrafo = document.createElement("p"); // cria um parágrafo para cada aluno

        if (alunos.nota >= 7) {
            paragrafo.className  = "corAprovado"
            paragrafo.innerHTML = alunos.nome + "-->" + alunos.nota + " (Aprovado)";
        } else if (alunos.nota < 7) {
            paragrafo.className  = "corReprovado"
            paragrafo.innerHTML = alunos.nome + "-->" + alunos.nota + " (Reprovado)";
        }

        listaHTML.appendChild(paragrafo) // adiciona o parágrafo à lista
    });
}

// Nessas funções, nos chamamos a função "filtrarAlunos" que esta com o parâmetro LISTA
function mostrarAprovados() {
    let alunosAprovados = listaAlunos.filter(alunos => alunos.nota >= 7)
    filtrarAlunos(alunosAprovados)
}

function mostrarReprovados() {
    let alunosReprovados = listaAlunos.filter(alunos => alunos.nota < 7)
    filtrarAlunos(alunosReprovados)
}

function mostrarTodos(){
    filtrarAlunos(listaAlunos)
}